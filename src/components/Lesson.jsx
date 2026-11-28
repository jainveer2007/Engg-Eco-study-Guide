import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import Diagram from './Diagram';
import SourceViewer from './SourceViewer';
import TopicQuiz from './TopicQuiz';
import { LESSONS } from '../data/lessons';
import { getQuestionTopicByNumber } from '../data/questions';
import { renderMarkdownWithMath } from '../utils/math';

function renderMarkdownHtml(mdText) {
  return renderMarkdownWithMath(mdText);
}

function parseLessonSegments(rawMarkdown) {
  const lines = (rawMarkdown || '').split(/\r?\n/);
  const segments = [];
  let mdBuffer = [];

  const flushMd = () => {
    const text = mdBuffer.join('\n').trim();
    if (text) {
      segments.push({ type: 'markdown', html: renderMarkdownHtml(text) });
    }
    mdBuffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Check for ```diagram fence
    if (/^```diagram\s*$/.test(line.trim())) {
      flushMd();
      const jsonLines = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        jsonLines.push(lines[i]);
        i += 1;
      }
      segments.push({ type: 'diagram', raw: jsonLines.join('\n') });
      i += 1;
      continue;
    }

    // Check for :::note / :::key / :::warn directive
    const calloutMatch = line.trim().match(/^:::(note|key|warn)\s*$/);
    if (calloutMatch) {
      flushMd();
      const variant = calloutMatch[1];
      const bodyLines = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ':::') {
        bodyLines.push(lines[i]);
        i += 1;
      }
      segments.push({
        type: 'callout',
        variant,
        html: renderMarkdownHtml(bodyLines.join('\n').trim()),
      });
      i += 1;
      continue;
    }

    mdBuffer.push(line);
    i += 1;
  }

  flushMd();
  return segments;
}

const CALLOUT_LABELS = {
  note: 'Note',
  key: 'Key Takeaway',
  warn: 'Important Caution',
};

export default function Lesson({
  lesson,
  prevLesson,
  nextLesson,
  totalLessons,
  isCompleted,
  onToggleComplete,
  quizAnswers = {},
  onSelectQuizAnswer,
  onClearQuizAnswer,
  onResetQuizQuestions,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
}) {
  const segments = useMemo(
    () => (lesson ? parseLessonSegments(lesson.content) : []),
    [lesson]
  );

  if (!lesson) {
    const firstLesson = LESSONS[0];
    return (
      <main className="flex-1 min-w-0 flex flex-col">
        <header
          className="sticky top-0 z-20 px-4 sm:px-8 h-14 border-b flex items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--sf)',
            borderColor: 'var(--bd)',
          }}
        >
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--bd)', color: 'var(--tx)' }}
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium" style={{ color: 'var(--mu)' }}>
            Topic Not Found
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--bd)', color: 'var(--tx)' }}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 sm:px-8 py-16 text-center space-y-4">
          <h1 className="font-serif-academic text-2xl font-bold" style={{ color: 'var(--tx)' }}>
            Study topic not found
          </h1>
          <p className="text-sm" style={{ color: 'var(--mu)' }}>
            The requested lesson URL does not match any topic in the Engineering Economics syllabus.
          </p>
          {firstLesson && (
            <Link
              to={`/lesson/${firstLesson.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
              style={{ backgroundColor: 'var(--ac)', color: '#ffffff' }}
            >
              Go to {firstLesson.number}: {firstLesson.title}
            </Link>
          )}
        </div>
      </main>
    );
  }

  const completed = isCompleted(lesson.id);
  const topicQuiz = getQuestionTopicByNumber(lesson.number);

  return (
    <main className="flex-1 min-w-0 flex flex-col md:h-full md:min-h-0 md:overflow-y-auto">
      {/* Sticky Top Bar */}
      <header
        className="sticky top-0 z-30 px-4 sm:px-8 h-14 border-b flex items-center justify-between gap-3 backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--sf) 90%, transparent)',
          borderColor: 'var(--bd)',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open curriculum navigation"
            className="md:hidden p-2 rounded-lg border shrink-0 cursor-pointer"
            style={{ borderColor: 'var(--bd)', color: 'var(--tx)' }}
          >
            <Menu className="w-4 h-4" />
          </button>

          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm truncate" style={{ color: 'var(--mu)' }}>
            <span>{lesson.categoryLabel}</span>
            <span className="mx-1.5">/</span>
            <span className="hidden sm:inline">{lesson.subcategoryLabel}</span>
            <span className="hidden sm:inline mx-1.5">/</span>
            <span className="font-medium" style={{ color: 'var(--tx)' }}>
              {lesson.lectureCode}
            </span>
          </nav>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="p-2 rounded-lg border shrink-0 cursor-pointer transition-colors"
          style={{
            borderColor: 'var(--bd)',
            backgroundColor: 'var(--bg)',
            color: 'var(--tx)',
          }}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Lesson Container */}
      <article key={lesson.id} className="max-w-3xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-10 flex-1">
        {/* Lesson Header */}
        <div
          className="pb-6 mb-8 border-b space-y-4"
          style={{ borderColor: 'var(--bd)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--ac)' }}
              >
                Study topic {lesson.number} / {String(totalLessons).padStart(2, '0')}
              </span>
              <span
                className="px-2 py-0.5 text-[11px] font-medium rounded-md border"
                style={{
                  borderColor: 'var(--bd)',
                  backgroundColor: 'var(--sf)',
                  color: 'var(--mu)',
                }}
              >
                {lesson.lectureCode} · {lesson.groupLabel}
              </span>
              {topicQuiz && (
                <a
                  href="#practice-quiz"
                  className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-full border border-[var(--bd)] bg-[var(--sf)] text-[var(--mu)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors"
                >
                  {topicQuiz.questionCount} practice Qs
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: completed ? 'var(--ac2)' : 'var(--sf)',
                borderColor: completed ? 'var(--ac)' : 'var(--bd)',
                color: completed ? 'var(--ac)' : 'var(--tx)',
              }}
            >
              {completed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  <span>Mark as complete</span>
                </>
              )}
            </button>
          </div>

          <h1
            className="font-serif-academic text-2xl sm:text-3xl font-bold leading-tight"
            style={{ color: 'var(--tx)' }}
          >
            {lesson.title}
          </h1>
        </div>

        {/* Parsed Markdown + Callouts + Diagrams */}
        <div className="lesson-content">
          {segments.map((seg, idx) => {
            if (seg.type === 'diagram') {
              return <Diagram key={idx} raw={seg.raw} />;
            }

            if (seg.type === 'callout') {
              return (
                <div key={idx} className={`callout callout-${seg.variant}`}>
                  <div
                    className="callout-title"
                    style={{
                      color:
                        seg.variant === 'warn'
                          ? 'var(--warn-bd)'
                          : seg.variant === 'note'
                            ? 'var(--note-bd)'
                            : 'var(--ac)',
                    }}
                  >
                    {CALLOUT_LABELS[seg.variant] || 'Note'}
                  </div>
                  <div
                    className="callout-body"
                    dangerouslySetInnerHTML={{ __html: seg.html }}
                  />
                </div>
              );
            }

            return (
              <div
                key={idx}
                dangerouslySetInnerHTML={{ __html: seg.html }}
              />
            );
          })}
        </div>

        {/* Practice Questions for This Topic */}
        <TopicQuiz
          lessonNumber={lesson.number}
          answers={quizAnswers}
          onSelectAnswer={onSelectQuizAnswer}
          onClearAnswer={onClearQuizAnswer}
          onResetTopic={onResetQuizQuestions}
        />

        {/* Source Files & Slide Notes */}
        <SourceViewer sourceRefs={lesson.sourceRefs} />

        {/* Responsive Previous / Next Lesson Navigation */}
        <nav
          aria-label="Lesson pagination"
          className="grid grid-cols-2 gap-3 mt-10 pt-6 border-t"
          style={{ borderColor: 'var(--bd)' }}
        >
          {prevLesson ? (
            <Link
              to={`/lesson/${prevLesson.slug}`}
              className="group flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border transition-colors min-w-0 h-full hover:border-[var(--ac)]"
              style={{
                backgroundColor: 'var(--sf)',
                borderColor: 'var(--bd)',
              }}
            >
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5"
                style={{ color: 'var(--ac)' }}
              />
              <div className="min-w-0">
                <span
                  className="block text-[11px] font-semibold tracking-wider uppercase truncate"
                  style={{ color: 'var(--mu)' }}
                >
                  PREVIOUS · {prevLesson.number}
                </span>
                <span
                  className="hidden sm:block truncate text-sm font-medium mt-0.5"
                  style={{ color: 'var(--tx)' }}
                >
                  {prevLesson.title}
                </span>
              </div>
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}

          {nextLesson ? (
            <Link
              to={`/lesson/${nextLesson.slug}`}
              className="group flex items-center justify-end gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border transition-colors min-w-0 h-full hover:border-[var(--ac)]"
              style={{
                backgroundColor: 'var(--sf)',
                borderColor: 'var(--bd)',
              }}
            >
              <div className="min-w-0 text-right">
                <span
                  className="block text-[11px] font-semibold tracking-wider uppercase truncate"
                  style={{ color: 'var(--mu)' }}
                >
                  NEXT · {nextLesson.number}
                </span>
                <span
                  className="hidden sm:block truncate text-sm font-medium mt-0.5"
                  style={{ color: 'var(--tx)' }}
                >
                  {nextLesson.title}
                </span>
              </div>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                style={{ color: 'var(--ac)' }}
              />
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}
        </nav>
      </article>
    </main>
  );
}

