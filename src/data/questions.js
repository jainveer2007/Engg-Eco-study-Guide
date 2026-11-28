import questionBank from './questionBank.json';

export const QUESTION_BANK = questionBank;
export const QUESTION_TOPICS = questionBank.topics || [];

export const ALL_QUESTIONS = QUESTION_TOPICS.flatMap((topic) =>
  (topic.questions || []).map((q) => ({
    ...q,
    topicId: topic.id,
    topicTitle: topic.title,
    difficulty: topic.difficulty,
  }))
);

export const TOTAL_QUESTION_COUNT = ALL_QUESTIONS.length;

const TOPIC_BY_NUMBER_MAP = new Map(QUESTION_TOPICS.map((topic) => [topic.id, topic]));

/**
 * O(1) lookup for a question topic matching a lesson's two-digit number.
 * @param {string} topicNumber
 * @returns {object | null}
 */
export function getQuestionTopicByNumber(topicNumber) {
  if (!topicNumber) return null;
  return TOPIC_BY_NUMBER_MAP.get(String(topicNumber)) || null;
}

