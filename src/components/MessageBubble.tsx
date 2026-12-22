import { useState } from 'react';
import type { Card } from '@/lib/cards';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Message } from '@/lib/ai';
function Flashcard({ card, index }: { card: Card; index: number }) {
  const [visible, setVisible] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: visible }}
      onPress={() => setVisible(!visible)}
      style={[styles.bubble, styles.assistant]}
    >
      <Text style={styles.label}>
        CARD {index + 1} · {visible ? 'HIDE ANSWER' : 'SHOW ANSWER'}
      </Text>
      <Text style={styles.assistantText}>{card.question}</Text>
      {visible && <Text style={styles.answer}>{card.answer}</Text>}
    </Pressable>
  );
}
export default function MessageBubble({ message }: { message: Message }) {
  if (message.cards)
    return (
      <View>
        {message.cards.map((card, index) => (
          <Flashcard key={index} card={card} index={index} />
        ))}
      </View>
    );
  const isUser = message.role === 'user';
  return (
    <View style={[styles.bubble, isUser ? styles.user : styles.assistant]}>
      <Text style={isUser ? styles.userText : styles.assistantText}>
        {message.content}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  label: { fontSize: 12, fontWeight: '700', color: '#155e59', marginBottom: 8 },
  answer: { fontSize: 16, lineHeight: 23, color: '#155e59', marginTop: 10 },
  bubble: {
    maxWidth: '85%',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#155e59',
  },
  assistant: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  userText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 23,
  },
  assistantText: {
    color: '#111827',
    fontSize: 16,
    lineHeight: 23,
  },
});
