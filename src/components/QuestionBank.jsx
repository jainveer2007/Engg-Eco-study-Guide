import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Menu, Moon, RotateCcw, Shuffle, Sun } from 'lucide-react';
import { ALL_QUESTIONS, QUESTION_BANK, QUESTION_TOPICS } from '../data/questions';
import { LESSONS } from '../data/lessons';
import QuestionCard, { DifficultyBadge } from './QuestionCard';

const LESSON_BY_NUMBER = new Map(LESSONS.map((l) => [l.number, l]));

function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuestionBank({
  answers,
  onSelectAnswer,
  onClearAnswer,
  onResetQuestions,
  onResetAll,
  overallStats,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const topicParam = searchParams.get('topic') || 'all';
  const validTopicIds = useMemo(() => new Set(QUESTION_TOPICS.map((t) => t.id)), []);
  const selectedTopic = validTopicIds.has(topicParam) ? topicParam : 'all';

  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [shuffledOrder, setShuffledOrder] = useState(null);

  const handleTopicChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete('topic');
    } else {
      next.set('topic', value);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (selectedTopic !== 'all' && q.topicId !== selectedTopic) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;

      const chosen = answers[q.id];
      const hasAnswered = Number.isInteger(chosen);
      if (statusFilter === 'unanswered' && hasAnswered) return false;
      if (statusFilter === 'correct' && (!hasAnswered || chosen !== q.correctIndex)) return false;
      if (statusFilter === 'incorrect' && (!hasAnswered || chosen === q.correctIndex)) return false;

      return true;
    });
  }, [selectedTopic, difficultyFilter, statusFilter, answers]);

  const isShuffled = Array.isArray(shuffledOrder);

  const displayedQuestions = useMemo(() => {
    if (!isShuffled) return filteredQuestions;
    const rankMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
    return [...filteredQuestions].sort(
      (a, b) => (rankMap.get(a.id) ?? 0) - (rankMap.get(b.id) ?? 0)
    );
  }, [filteredQuestions, isShuffled, shuffledOrder]);

  const groupedTopics = useMemo(() => {
    if (isShuffled) return [];
    const groups = new Map();
    for (const q of displayedQuestions) {
      if (!groups.has(q.topicId)) {
        groups.set(q.topicId, {
          id: q.topicId,
          title: q.topicTitle,
          difficulty: q.difficulty,
          questions: [],
        });
      }
      groups.get(q.topicId).questions.push(q);
    }
    return Array.from(groups.values());
  }, [displayedQuestions, isShuffled]);

  const isFiltered =
    selectedTopic !== 'all' || difficultyFilter !== 'all' || statusFilter !== 'all';

  const visibleIds = displayedQuestions.map((q) => q.id);
  const anyVisibleAnswered = visibleIds.some((id) => Number.isInteger(answers[id]));

  const toggleShuffle = () => {
    if (isShuffled) {
      setShuffledOrder(null);
    } else {
      setShuffledOrder(fisherYatesShuffle(ALL_QUESTIONS.map((q) => q.id)));
    }
  };

  const handleReset = () => {
    if (!isFiltered) {
      onResetAll();
    } else {
      onResetQuestions(visibleIds);
    }
  };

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

          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm truncate text-[var(--mu)]">
            <span>Practice</span>
            <span className="mx-1.5">&gt;</span>
            <span className="font-medium text-[var(--tx)]">Topic-wise Question Bank</span>
          </nav>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="p-2 rounded-lg border shrink-0 cursor-pointer transition-colors hover:border-[var(--ac)] hover:text-[var(--ac)]"
          style={{
            borderColor: 'var(--bd)',
            backgroundColor: 'var(--bg)',
            color: 'var(--tx)',
          }}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-8 sm:py-10 space-y-6">
        {/* Header & Metadata */}
        <div className="pb-6 border-b border-[var(--bd)] space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-wider uppercase text-[var(--ac)]">
              Practice Mode
            </span>
            {QUESTION_BANK.format_version && (
              <span className="px-2 py-0.5 text-[11px] font-mono rounded-full border border-[var(--bd)] bg-[var(--sf)] text-[var(--mu)]">
                v{QUESTION_BANK.format_version}
              </span>
            )}
          </div>

          <h1 className="font-serif-academic text-2xl sm:text-3xl font-bold leading-tight text-[var(--tx)]">
            {QUESTION_BANK.title}
          </h1>

          {Array.isArray(QUESTION_BANK.source_basis) && QUESTION_BANK.source_basis.length > 0 && (
            <details className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] overflow-hidden">
              <summary className="px-4 py-2.5 text-xs font-semibold text-[var(--mu)] cursor-pointer select-none">
                Source Basis &amp; Coverage Notes ({QUESTION_BANK.source_basis.length})
              </summary>
              <ul className="px-4 pb-3 pt-1 border-t border-[var(--bd)] space-y-1 text-xs text-[var(--mu)] list-disc pl-8">
                {QUESTION_BANK.source_basis.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </details>
          )}

          {/* 4 Summary Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)]">
                Total Bank
              </div>
              <div className="mt-1 text-xl font-mono font-bold text-[var(--tx)]">
                {overallStats.totalCount}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)]">
                Answered
              </div>
              <div className="mt-1 text-xl font-mono font-bold text-[var(--tx)]">
                {overallStats.answeredCount}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)]">
                Correct
              </div>
              <div className="mt-1 text-xl font-mono font-bold text-[var(--ac)]">
                {overallStats.correctCount}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)]">
                Accuracy
              </div>
              <div className="mt-1 text-xl font-mono font-bold text-[var(--ac)]">
                {overallStats.accuracy}%
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Control Panel */}
        <section
          aria-label="Question bank filters"
          className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-4 space-y-3.5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="flex-1 min-w-0">
              <label
                htmlFor="topic-filter"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)] mb-1"
              >
                Topic Filter
              </label>
              <select
                id="topic-filter"
                value={selectedTopic}
                onChange={(e) => handleTopicChange(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[var(--bd)] bg-[var(--bg)] text-[var(--tx)] outline-none"
              >
                <option value="all">All Topics ({ALL_QUESTIONS.length} questions)</option>
                {QUESTION_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.id}. {t.title} ({t.questionCount})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleShuffle}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  isShuffled
                    ? 'border-[var(--ac)] bg-[var(--ac2)] text-[var(--ac)]'
                    : 'border-[var(--bd)] bg-[var(--bg)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)]'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{isShuffled ? 'Shuffled' : 'Shuffle'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={isFiltered ? !anyVisibleAnswered : overallStats.answeredCount === 0}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--bg)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isFiltered ? 'Reset Filtered' : 'Reset All'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {/* Difficulty Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)] mr-1">
                Difficulty:
              </span>
              {['all', 'easy', 'moderate', 'hard'].map((level) => {
                const active = difficultyFilter === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficultyFilter(level)}
                    className={`px-2.5 py-1 text-xs font-medium capitalize rounded-full border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--ac)] bg-[var(--ac2)] text-[var(--ac)]'
                        : 'border-[var(--bd)] bg-[var(--bg)] text-[var(--mu)] hover:border-[var(--ac)] hover:text-[var(--ac)]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mu)] mr-1">
                Status:
              </span>
              {['all', 'unanswered', 'incorrect', 'correct'].map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-2.5 py-1 text-xs font-medium capitalize rounded-full border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--ac)] bg-[var(--ac2)] text-[var(--ac)]'
                        : 'border-[var(--bd)] bg-[var(--bg)] text-[var(--mu)] hover:border-[var(--ac)] hover:text-[var(--ac)]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-xs text-[var(--mu)] pt-1 border-t border-[var(--bd)]">
            Showing <span className="font-mono font-semibold text-[var(--tx)]">{displayedQuestions.length}</span> of{' '}
            <span className="font-mono">{ALL_QUESTIONS.length}</span> questions
          </div>
        </section>

        {/* Questions Display */}
        {displayedQuestions.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm rounded-xl border border-dashed border-[var(--bd)] text-[var(--mu)]">
            No questions match the selected filters.
          </div>
        ) : isShuffled ? (
          <div className="space-y-3">
            {displayedQuestions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedOption={answers[q.id]}
                onSelect={onSelectAnswer}
                onClear={onClearAnswer}
                showTopicBadge
              />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {groupedTopics.map((group) => {
              const linkedLesson = LESSON_BY_NUMBER.get(group.id);
              return (
                <section key={group.id} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--bd)]">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded-full bg-[var(--ac2)] text-[var(--ac)]">
                        {group.id}
                      </span>
                      <h2 className="font-serif-academic text-lg font-semibold text-[var(--tx)]">
                        {group.title}
                      </h2>
                      <DifficultyBadge difficulty={group.difficulty} />
                    </div>

                    {linkedLesson && (
                      <Link
                        to={`/lesson/${linkedLesson.slug}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--sf)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Lesson</span>
                      </Link>
                    )}
                  </div>

                  <div className="space-y-3">
                    {group.questions.map((q) => (
                      <QuestionCard
                        key={q.id}
                        question={q}
                        selectedOption={answers[q.id]}
                        onSelect={onSelectAnswer}
                        onClear={onClearAnswer}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

