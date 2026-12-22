export type Card = { question: string; answer: string };

export function parseCards(text: string): Card[] | null {
  try {
    const cards = JSON.parse(
      text
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/, ''),
    );
    if (
      !Array.isArray(cards) ||
      !cards.length ||
      !cards.every(
        (card) =>
          typeof card?.question === 'string' &&
          card.question.trim() &&
          typeof card.answer === 'string' &&
          card.answer.trim(),
      )
    )
      return null;
    return cards;
  } catch {
    return null;
  }
}
