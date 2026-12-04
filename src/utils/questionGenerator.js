export function getSegmentQuestions(segment) {
  const existing = segment?.mcqs || [];
  if (existing.length > 0) return existing;

  const placards = segment?.placards || [];
  return placards.map((card, idx) => {
    const distractors = placards
      .filter((_, i) => i !== idx)
      .map((c) => c.rule)
      .slice(0, 3);

    while (distractors.length < 3) {
      distractors.push('No legal rule or safeguard applies here.');
    }

    return {
      id: `${segment.id}-gen-${idx}`,
      question: `Which rule applies to "${card.title}"?`,
      options: [card.rule, ...distractors],
      correctIndex: 0,
      explanation: card.keyTakeaway || card.rule,
    };
  });
}