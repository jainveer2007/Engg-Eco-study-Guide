import renderMathInElement from 'katex/contrib/auto-render';
import { marked } from 'marked';

const IGNORED_TAGS = new Set([
  'SCRIPT',
  'NOSCRIPT',
  'STYLE',
  'TEXTAREA',
  'PRE',
  'CODE',
  'OPTION',
  'INPUT',
  'SELECT',
]);

/**
 * Scan text for valid Pandoc-style inline $...$ math (avoiding currency like "$100 and $200")
 * and return segments or normalized text where valid inline math is delimited cleanly.
 */
function findInlineDollarMath(text) {
  const matches = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '\\') {
      i += 2;
      continue;
    }
    if (text[i] === '$' && text[i + 1] !== '$') {
      const nextChar = text[i + 1];
      if (!nextChar || /\s/.test(nextChar)) {
        i += 1;
        continue;
      }
      // Search for matching closing single $
      let j = i + 1;
      let foundClose = -1;
      while (j < text.length) {
        if (text[j] === '\\') {
          j += 2;
          continue;
        }
        if (text[j] === '\n') {
          break;
        }
        if (text[j] === '$' && text[j + 1] !== '$') {
          const prevChar = text[j - 1];
          const afterChar = text[j + 1];
          const validClose =
            prevChar && !/\s/.test(prevChar) && (!afterChar || !/\d/.test(afterChar));
          if (validClose) {
            foundClose = j;
            break;
          }
        }
        j += 1;
      }
      if (foundClose !== -1) {
        matches.push({ start: i, end: foundClose + 1, inner: text.slice(i + 1, foundClose) });
        i = foundClose + 1;
        continue;
      }
    }
    i += 1;
  }
  return matches;
}

function escapeHtmlInMath(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Protect math expressions inside raw Markdown before marked.parse() so underscores,
 * asterisks, and backslashes inside LaTeX are preserved verbatim.
 */
export function renderMarkdownWithMath(mdText) {
  const source = mdText || '';
  const codeSegments = [];
  const mathTokens = [];

  const stashCode = (match) => {
    const idx = codeSegments.length;
    codeSegments.push(match);
    return `@@CODE_BLOCK_${idx}@@`;
  };

  // 1. Protect fenced code blocks and inline code spans first
  let masked = source.replace(/```[\s\S]*?```/g, stashCode);
  masked = masked.replace(/`[^`\n]+`/g, stashCode);

  const stashMath = (raw) => {
    const idx = mathTokens.length;
    mathTokens.push(escapeHtmlInMath(raw));
    return `@@MATH_TOKEN_${idx}@@`;
  };

  // 2. Protect display and escaped LaTeX delimiters
  masked = masked.replace(/\$\$([\s\S]+?)\$\$/g, (m) => stashMath(m));
  masked = masked.replace(/\\\\\[([\s\S]+?)\\\\\]/g, (_, body) => stashMath(`\\[${body}\\]`));
  masked = masked.replace(/\\\[([\s\S]+?)\\\]/g, (m) => stashMath(m));
  masked = masked.replace(/\\\\\(([\s\S]+?)\\\\\)/g, (_, body) => stashMath(`\\(${body}\\)`));
  masked = masked.replace(/\\\(([\s\S]+?)\\\)/g, (m) => stashMath(m));

  // 3. Protect valid inline $...$ formulas while keeping currency untouched
  const dollarMatches = findInlineDollarMath(masked);
  if (dollarMatches.length > 0) {
    let rebuilt = '';
    let cursor = 0;
    for (const match of dollarMatches) {
      rebuilt += masked.slice(cursor, match.start);
      rebuilt += stashMath(`\\(${match.inner}\\)`);
      cursor = match.end;
    }
    rebuilt += masked.slice(cursor);
    masked = rebuilt;
  }

  // 4. Restore code blocks so marked renders them normally
  masked = masked.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, idx) => codeSegments[Number(idx)]);

  // 5. Parse markdown and restore protected math tokens
  let html = marked.parse(masked);
  html = html.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)]);
  html = html
    .replace(/<table/g, '<div class="table-scroll"><table')
    .replace(/<\/table>/g, '</table></div>');

  return html;
}

/**
 * Normalize safe inline $...$ and double-escaped \\(...\\) / \\[...\\] in plain text nodes
 * outside code/katex elements so katex auto-render handles them without touching currency.
 */
function normalizeTextNodesForAutoRender(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node = walker.nextNode();
  while (node) {
    let parent = node.parentElement;
    let skip = false;
    while (parent && parent !== root.parentElement) {
      if (
        IGNORED_TAGS.has(parent.tagName) ||
        parent.classList?.contains('katex') ||
        parent.classList?.contains('katex-display') ||
        parent.isContentEditable
      ) {
        skip = true;
        break;
      }
      parent = parent.parentElement;
    }
    if (!skip && node.nodeValue && /[$\\]/.test(node.nodeValue)) {
      textNodes.push(node);
    }
    node = walker.nextNode();
  }

  for (const textNode of textNodes) {
    let val = textNode.nodeValue;
    let changed = false;

    if (val.includes('\\\\(') || val.includes('\\\\[')) {
      const next = val
        .replace(/\\\\\(([\s\S]+?)\\\\\)/g, '\\($1\\)')
        .replace(/\\\\\[([\s\S]+?)\\\\\]/g, '\\[$1\\]');
      if (next !== val) {
        val = next;
        changed = true;
      }
    }

    // Temporarily convert valid inline $...$ (ignoring currency) into \(...\)
    if (val.includes('$')) {
      const displayParts = val.split(/(\$\$[\s\S]+?\$\$)/g);
      let rebuilt = '';
      for (let i = 0; i < displayParts.length; i += 1) {
        const part = displayParts[i];
        if (i % 2 === 1) {
          rebuilt += part;
        } else {
          const matches = findInlineDollarMath(part);
          if (matches.length === 0) {
            rebuilt += part;
          } else {
            let cursor = 0;
            for (const m of matches) {
              rebuilt += part.slice(cursor, m.start);
              rebuilt += `\\(${m.inner}\\)`;
              cursor = m.end;
            }
            rebuilt += part.slice(cursor);
            changed = true;
          }
        }
      }
      val = rebuilt;
    }

    if (changed) {
      textNode.nodeValue = val;
    }
  }
}

const KATEX_OPTIONS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '\\(', right: '\\)', display: false },
  ],
  ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
  ignoredClasses: ['katex', 'katex-display'],
  throwOnError: false,
  strict: false,
};

/**
 * Render all LaTeX formulas inside an HTML element safely without duplicating KaTeX markup.
 * @param {HTMLElement | null} element
 */
export function renderMathInContainer(element) {
  if (!element || typeof document === 'undefined') return;
  normalizeTextNodesForAutoRender(element);
  renderMathInElement(element, KATEX_OPTIONS);
}

