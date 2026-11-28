/**
 * Filter lessons by title, category, subcategory, groupLabel, lecture number, or keywords.
 * @param {Array} lessons
 * @param {string} query
 * @returns {Array}
 */
export function filterLessons(lessons, query) {
  const trimmed = (query || '').trim().toLowerCase();
  if (!trimmed) return lessons;

  const terms = trimmed.split(/\s+/).filter(Boolean);

  return lessons.filter((lesson) => {
    const haystack = [
      lesson.title,
      lesson.number,
      lesson.lectureCode || '',
      lesson.categoryLabel || '',
      lesson.subcategoryLabel || '',
      lesson.groupLabel || '',
      lesson.co || '',
      ...(lesson.keywords || []),
    ]
      .join(' ')
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}

