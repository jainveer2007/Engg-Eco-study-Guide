import { useState, useMemo, useCallback } from 'react';
import { ALL_QUESTIONS } from '../data/questions';
import { loadQuizAnswers, saveQuizAnswers } from '../utils/storage';

const VALID_QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

function sanitizeAnswers(rawAnswers) {
  const sanitized = {};
  for (const [qId, optionIdx] of Object.entries(rawAnswers || {})) {
    const question = VALID_QUESTION_MAP.get(qId);
    if (
      question &&
      Number.isInteger(optionIdx) &&
      optionIdx >= 0 &&
      optionIdx < (question.options?.length || 0)
    ) {
      sanitized[qId] = optionIdx;
    }
  }
  return sanitized;
}

/**
 * Manage quiz answers and live stats persisted to localStorage.
 */
export function useQuizProgress() {
  const [answers, setAnswers] = useState(() => sanitizeAnswers(loadQuizAnswers()));

  const updateAndPersist = useCallback((updater) => {
    setAnswers((prev) => {
      const next = updater(prev);
      saveQuizAnswers(next);
      return next;
    });
  }, []);

  const selectAnswer = useCallback(
    (questionId, optionIndex) => {
      const question = VALID_QUESTION_MAP.get(questionId);
      if (
        !question ||
        !Number.isInteger(optionIndex) ||
        optionIndex < 0 ||
        optionIndex >= (question.options?.length || 0)
      ) {
        return;
      }
      updateAndPersist((prev) => ({
        ...prev,
        [questionId]: optionIndex,
      }));
    },
    [updateAndPersist]
  );

  const clearAnswer = useCallback(
    (questionId) => {
      updateAndPersist((prev) => {
        if (!(questionId in prev)) return prev;
        const next = { ...prev };
        delete next[questionId];
        return next;
      });
    },
    [updateAndPersist]
  );

  const resetQuestions = useCallback(
    (questionIds) => {
      const idSet = new Set(questionIds || []);
      if (idSet.size === 0) return;
      updateAndPersist((prev) => {
        const next = { ...prev };
        let changed = false;
        for (const id of idSet) {
          if (id in next) {
            delete next[id];
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    },
    [updateAndPersist]
  );

  const resetAll = useCallback(() => {
    updateAndPersist(() => ({}));
  }, [updateAndPersist]);

  const overallStats = useMemo(() => {
    const totalCount = ALL_QUESTIONS.length;
    let answeredCount = 0;
    let correctCount = 0;

    for (const q of ALL_QUESTIONS) {
      const chosen = answers[q.id];
      if (Number.isInteger(chosen)) {
        answeredCount += 1;
        if (chosen === q.correctIndex) {
          correctCount += 1;
        }
      }
    }

    const accuracy =
      answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

    return {
      answeredCount,
      correctCount,
      totalCount,
      accuracy,
    };
  }, [answers]);

  return {
    answers,
    selectAnswer,
    clearAnswer,
    resetQuestions,
    resetAll,
    overallStats,
  };
}

