/**
 * Compute progress summary for a set of completed IDs and total lessons.
 * @param {string[]} completedIds
 * @param {number} totalCount
 * @returns {{ completedCount: number, totalCount: number, percentage: number }}
 */
export function calculateProgress(completedIds, totalCount) {
  const safeTotal = Math.max(0, totalCount);
  const completedCount = Array.isArray(completedIds) ? completedIds.length : 0;
  const percentage =
    safeTotal > 0 ? Math.min(100, Math.round((completedCount / safeTotal) * 100)) : 0;
  return {
    completedCount,
    totalCount: safeTotal,
    percentage,
  };
}

/**
 * Check if a lesson ID is marked completed.
 * @param {string[]} completedIds
 * @param {string} lessonId
 * @returns {boolean}
 */
export function isLessonCompleted(completedIds, lessonId) {
  return Array.isArray(completedIds) && completedIds.includes(lessonId);
}

/**
 * Toggle a lesson ID inside the completed list.
 * @param {string[]} completedIds
 * @param {string} lessonId
 * @returns {string[]}
 */
export function toggleLessonId(completedIds, lessonId) {
  const current = Array.isArray(completedIds) ? completedIds : [];
  if (current.includes(lessonId)) {
    return current.filter((id) => id !== lessonId);
  }
  return [...current, lessonId];
}

