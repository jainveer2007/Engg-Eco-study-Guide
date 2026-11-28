import { useState, useCallback } from 'react';
import { getCompletedLessons, saveCompletedLessons } from '../utils/storage';
import { calculateProgress, isLessonCompleted, toggleLessonId } from '../utils/progress';

/**
 * Manage completed lesson state backed by localStorage.
 * @param {number} totalLessons
 * @param {string[]} validLessonIds
 */
export function useProgress(totalLessons, validLessonIds = []) {
  const [completedIds, setCompletedIds] = useState(() => {
    const stored = getCompletedLessons();
    if (!validLessonIds.length) return stored;
    const validSet = new Set(validLessonIds);
    return stored.filter((id) => validSet.has(id));
  });

  const toggleComplete = useCallback((lessonId) => {
    setCompletedIds((prev) => {
      const next = toggleLessonId(prev, lessonId);
      saveCompletedLessons(next);
      return next;
    });
  }, []);

  const isCompleted = useCallback(
    (lessonId) => isLessonCompleted(completedIds, lessonId),
    [completedIds]
  );

  const stats = calculateProgress(completedIds, totalLessons);

  return {
    completedIds,
    toggleComplete,
    isCompleted,
    ...stats,
  };
}

