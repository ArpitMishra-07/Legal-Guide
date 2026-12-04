export function recordQuizResult(prevRecords = {}, segmentId, score, total) {
  const prev = prevRecords[segmentId] || {
    attempts: 0,
    bestScore: 0,
    lastScore: 0,
    total,
    history: [],
  };

  const entry = {
    score,
    total,
    date: new Date().toISOString(),
  };

  return {
    ...prevRecords,
    [segmentId]: {
      attempts: prev.attempts + 1,
      bestScore: Math.max(prev.bestScore, score),
      lastScore: score,
      total,
      history: [...prev.history, entry],
    },
  };
}