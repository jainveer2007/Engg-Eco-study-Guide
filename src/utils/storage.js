const STORAGE_KEYS = {
  COMPLETED: 'ee_study_guide_completed',
  THEME: 'ee_study_guide_theme',
  QUIZ_ANSWERS: 'ee_study_guide_quiz_answers',
};

/**
 * Load completed lesson IDs from localStorage.
 * @returns {string[]}
 */
export function getCompletedLessons() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.COMPLETED);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist completed lesson IDs to localStorage.
 * @param {string[]} ids
 */
export function saveCompletedLessons(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Load saved theme ('light' | 'dark') from localStorage.
 * @returns {'light' | 'dark'}
 */
export function getSavedTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

/**
 * Persist and apply theme attribute on the document root.
 * @param {'light' | 'dark'} theme
 */
export function applyAndSaveTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', normalized);
  try {
    window.localStorage.setItem(STORAGE_KEYS.THEME, normalized);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Load quiz answers map ({ [questionId]: nonNegativeInt }) from localStorage.
 * @returns {Record<string, number>}
 */
export function loadQuizAnswers() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.QUIZ_ANSWERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof key === 'string' && Number.isInteger(value) && value >= 0) {
        clean[key] = value;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

/**
 * Persist quiz answers map to localStorage.
 * @param {Record<string, number>} answers
 */
export function saveQuizAnswers(answers) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.QUIZ_ANSWERS, JSON.stringify(answers || {}));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
