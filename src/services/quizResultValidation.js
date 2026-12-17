export function sanitizeQuizResult(result) {
  if (!result || typeof result !== 'object') return null;

  const score = Number(result.score);
  const total = Number(result.total);
  if (
    result.score === null || result.score === '' ||
    result.total === null || result.total === '' ||
    !Number.isSafeInteger(score) ||
    !Number.isSafeInteger(total) ||
    total < 1 || total > 200 ||
    score < 0 || score > total
  ) return null;

  const weakTopics = Array.isArray(result.weakTopics)
    ? [...new Set(result.weakTopics
        .filter((topic) => typeof topic === 'string')
        .map((topic) => topic.trim().slice(0, 120))
        .filter(Boolean))]
        .slice(0, 30)
    : [];

  return { score, total, weakTopics };
}
