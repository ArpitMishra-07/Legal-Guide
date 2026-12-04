import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SHARED_STYLES, SPACING, TYPOGRAPHY } from '../theme';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizQuestionCard({
  questionItem,
  questionNumber,
  totalQuestions,
  selectedOptionIndex,
  onSelectOption,
  accentColor = COLORS.primary,
}) {
  if (!questionItem) {
    return null;
  }

  const hasAnswered = selectedOptionIndex !== null && selectedOptionIndex !== undefined;
  const isCorrectSelection = selectedOptionIndex === questionItem.correctIndex;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={[styles.questionCounter, { color: accentColor }]}>
          Question {questionNumber} of {totalQuestions}
        </Text>
        {hasAnswered && (
          <Text
            style={[
              styles.statusPill,
              isCorrectSelection ? styles.correctPillText : styles.wrongPillText,
            ]}
          >
            {isCorrectSelection ? 'Correct' : 'Incorrect'}
          </Text>
        )}
      </View>

      <Text style={styles.questionText}>{questionItem.question}</Text>

      <View style={styles.optionsList}>
        {questionItem.options.map((optionText, idx) => {
          const isSelected = selectedOptionIndex === idx;
          const isRightAnswer = questionItem.correctIndex === idx;

          let optionContainerStyle = styles.optionDefault;
          let letterBadgeStyle = styles.letterDefault;
          let optionTextStyle = styles.optionTextDefault;

          if (hasAnswered) {
            if (isRightAnswer) {
              optionContainerStyle = styles.optionCorrect;
              letterBadgeStyle = styles.letterCorrect;
              optionTextStyle = styles.optionTextCorrect;
            } else if (isSelected && !isRightAnswer) {
              optionContainerStyle = styles.optionWrong;
              letterBadgeStyle = styles.letterWrong;
              optionTextStyle = styles.optionTextWrong;
            }
          } else if (isSelected) {
            optionContainerStyle = [
              styles.optionDefault,
              { borderColor: accentColor },
            ];
          }

          return (
            <TouchableOpacity
              key={`${questionItem.id}-opt-${idx}`}
              activeOpacity={0.8}
              disabled={hasAnswered}
              onPress={() => onSelectOption(idx)}
              style={[styles.optionRow, optionContainerStyle]}
            >
              <View style={[styles.letterBadge, letterBadgeStyle]}>
                <Text style={styles.letterText}>
                  {OPTION_LETTERS[idx] || idx + 1}
                </Text>
              </View>
              <Text style={[styles.optionText, optionTextStyle]}>{optionText}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {hasAnswered && questionItem.explanation ? (
        <View
          style={[
            styles.explanationBox,
            isCorrectSelection ? styles.explanationCorrect : styles.explanationWrong,
          ]}
        >
          <Text style={styles.explanationTitle}>Why this answer?</Text>
          <Text style={styles.explanationBody}>{questionItem.explanation}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...SHARED_STYLES.card,
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  questionCounter: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  statusPill: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
  },
  correctPillText: {
    color: COLORS.successText,
  },
  wrongPillText: {
    color: COLORS.errorText,
  },
  questionText: {
    ...TYPOGRAPHY.h3,
    fontSize: 17,
    lineHeight: 24,
    marginBottom: SPACING.md,
  },
  optionsList: {
    gap: SPACING.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.sm + 2,
    gap: SPACING.sm,
  },
  optionDefault: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
  },
  optionCorrect: {
    backgroundColor: COLORS.successBg,
    borderColor: COLORS.successBorder,
  },
  optionWrong: {
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.errorBorder,
  },
  letterBadge: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  letterDefault: {
    backgroundColor: COLORS.background,
  },
  letterCorrect: {
    backgroundColor: COLORS.successBorder,
  },
  letterWrong: {
    backgroundColor: COLORS.errorBorder,
  },
  letterText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  optionText: {
    flex: 1,
    ...TYPOGRAPHY.body,
    fontSize: 14,
    lineHeight: 20,
  },
  optionTextDefault: {
    color: COLORS.textPrimary,
  },
  optionTextCorrect: {
    color: COLORS.successText,
    fontWeight: '600',
  },
  optionTextWrong: {
    color: COLORS.errorText,
  },
  explanationBox: {
    marginTop: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
  },
  explanationCorrect: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.successBorder,
  },
  explanationWrong: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.errorBorder,
  },
  explanationTitle: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  explanationBody: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
});