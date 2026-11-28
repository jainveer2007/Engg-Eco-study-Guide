import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ClipboardCheck, RotateCcw } from 'lucide-react';
import { getQuestionTopicByNumber } from '../data/questions';
import QuestionCard, { DifficultyBadge } from './QuestionCard';

export default function TopicQuiz({
  lessonNumber,
  answers,
  onSelectAnswer,
  onClearAnswer,
  onResetTopic,
}) {
  const [expanded, setExpanded] = useState(true);
  const topic = getQuestionTopicByNumber(lessonNumber);

  if (!topic) return null;

  const questions = topic.questions || [];
  const questionIds = questions.map((q) => q.id);

  let answeredCount = 0;
  let correctCount = 0;
  for (const q of questions) {
    const chosen = answers[q.id];
    if (Number.isInteger(chosen)) {
      answeredCount += 1;
      if (chosen === q.correctIndex) {
        correctCount += 1;
      }
    }
  }

  return (
    <section
      id="practice-quiz"
      aria-label="Practice questions"
      className="mt-10 border-t border-[var(--bd)] pt-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <ClipboardCheck className="w-4 h-4 text-[var(--ac)]" />
          <h2 className="font-serif-academic text-lg font-semibold text-[var(--tx)]">
            Practice Questions
          </h2>
          <DifficultyBadge difficulty={topic.difficulty} />
          <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full border border-[var(--bd)] bg-[var(--sf)] text-[var(--mu)]">
            {answeredCount > 0
              ? `${correctCount}/${questions.length} correct (${answeredCount} answered)`
              : `${questions.length} questions`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => onResetTopic(questionIds)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--sf)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <Link
            to={`/quiz?topic=${topic.id}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--sf)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors"
          >
            <span>Question Bank</span>
          </Link>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--bd)] bg-[var(--sf)] text-[var(--tx)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Collapse</span>
              </>
            ) : (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Expand</span>
              </>
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="space-y-3">
          {questions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              selectedOption={answers[q.id]}
              onSelect={onSelectAnswer}
              onClear={onClearAnswer}
            />
          ))}
        </div>
      )}
    </section>
  );
}

