import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCards } from '../src/lib/cards.ts';

test('reads plain and fenced arrays', () => {
  const cards = [{ question: 'What is JSX?', answer: 'A syntax extension.' }];
  const json = JSON.stringify(cards);
  assert.deepEqual(parseCards(json), cards);
  assert.deepEqual(parseCards('```json\n' + json + '\n```'), cards);
});

test('rejects malformed, empty and incomplete replies', () => {
  for (const text of ['Oops', '[]', '{}', '[null]', '[{"question":"Why?"}]',
    '[{"question":"Why?","answer":" "}]']) {
    assert.equal(parseCards(text), null);
  }
});
