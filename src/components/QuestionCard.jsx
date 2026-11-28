import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

const DIFFICULTY_STYLES = {
  easy: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  moderate: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  hard: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function DifficultyBadge({ difficulty }) {
  const key = (difficulty || 'moderate').toLowerCase();
  const styleClass = DIFFICULTY_STYLES[key] || DIFFICULTY_STYLES.moderate;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wide rounded-full border ${styleClass}`}
    >
      {key}
    </span>
  );
}

export default function QuestionCard({
  question,
  selectedOption,
  onSelect,
  onClear,
  showTopicBadge = false,
}) {
  const hasAnswered = Number.isInteger(selectedOption);
  const isCorrect = hasAnswered && selectedOption === question.correctIndex;

  return (
    <div className="rounded-xl border border-[var(--bd)] bg-[var(--sf)] p-4 sm:p-5 space-y-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-full bg-[var(--ac2)] text-[var(--ac)]">
            {question.id}
          </span>
          {showTopicBadge && question.topicId && (
            <span className="text-xs text-[var(--mu)] truncate max-w-[260px] sm:max-w-md">
              Topic {question.topicId} · {question.topicTitle}
            </span>
          )}
          {showTopicBadge && question.difficulty && (
            <DifficultyBadge difficulty={question.difficulty} />
          )}
        </div>

        {hasAnswered && onClear && (
          <button
            type="button"
            onClick={() => onClear(question.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--bg)] text-[var(--mu)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        )}
      </div>

      {/* Prompt */}
      <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[var(--tx)]">
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-2" role="radiogroup" aria-label={`Options for ${question.id}`}>
        {(question.options || []).map((optionText, idx) => {
          const isSelected = selectedOption === idx;
          const isOptionCorrect = idx === question.correctIndex;

          let optionClass =
            'border-[var(--bd)] bg-[var(--bg)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)]';
          let badgeClass = 'border-[var(--bd)] bg-[var(--sf)] text-[var(--mu)]';

          if (hasAnswered) {
            if (isOptionCorrect) {
              optionClass =
                'border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200';
              badgeClass =
                'border-emerald-500/50 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300';
            } else if (isSelected && !isOptionCorrect) {
              optionClass =
                'border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-200';
              badgeClass =
                'border-rose-500/50 bg-rose-500/20 text-rose-700 dark:text-rose-300';
            } else {
              optionClass =
                'border-[var(--bd)] bg-[var(--bg)] text-[var(--mu)] opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={hasAnswered}
              onClick={() => onSelect(question.id, idx)}
              className={`w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-sm transition-colors ${
                hasAnswered ? 'cursor-default' : 'cursor-pointer'
              } ${optionClass}`}
            >
              <span
                className={`mt-0.5 w-6 h-6 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 ${badgeClass}`}
              >
                {OPTION_LETTERS[idx] || idx + 1}
              </span>
              <span className="flex-1 leading-snug">{optionText}</span>
              {hasAnswered && isOptionCorrect && (
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {hasAnswered && isSelected && !isOptionCorrect && (
                <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Feedback */}
      {hasAnswered && question.explanation && (
        <div
          className={`p-3 rounded-lg border text-xs sm:text-sm leading-relaxed ${
            isCorrect
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-900 dark:text-rose-200'
          }`}
        >
          <span className="font-semibold mr-1.5">
            {isCorrect ? 'Correct:' : 'Incorrect:'}
          </span>
          <span>{question.explanation}</span>
        </div>
      )}
    </div>
  );
}

