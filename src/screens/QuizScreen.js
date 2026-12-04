import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SHARED_STYLES, SPACING, TYPOGRAPHY } from '../theme';
import QuizQuestionCard from '../components/QuizQuestionCard';

export default function QuizScreen({
  segment,
  onBackToPlacards,
  onBackToHome,
  onQuizComplete,
}) {
  const questions = segment?.mcqs || [];
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setQIndex(0);
    setAnswers({});
    setFinished(false);
  }, [segment?.id]);

  const currentQuestion = questions[qIndex];
  const selectedOption = answers[qIndex];
  const hasAnswered = selectedOption !== undefined;

  const calculateScore = (finalAnswers) => {
    return questions.reduce((acc, item, idx) => {
      return finalAnswers[idx] === item.correctIndex ? acc + 1 : acc;
    }, 0);
  };

  const handleSelectOption = (optionIdx) => {
    if (hasAnswered) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIdx }));
  };

  const handleNext = () => {
    if (qIndex < questions.length - 1) {
      setQIndex((i) => i + 1);
    } else {
      const score = calculateScore(answers);
      setFinished(true);
      onQuizComplete?.(segment.id, score, questions.length);
    }
  };

  const handleRetry = () => {
    setQIndex(0);
    setAnswers({});
    setFinished(false);
  };

  return (
    <ScrollView style={SHARED_STYLES.screenContainer} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBackToPlacards} style={styles.backLink}>
        <Text style={TYPOGRAPHY.caption}>← Back to Placards</Text>
      </TouchableOpacity>

      <Text style={TYPOGRAPHY.caption}>Segment Quiz</Text>
      <Text style={TYPOGRAPHY.h1}>{segment.title}</Text>

      {!finished && currentQuestion ? (
        <>
          <View style={styles.cardWrap}>
            <QuizQuestionCard
              questionItem={currentQuestion}
              questionNumber={qIndex + 1}
              totalQuestions={questions.length}
              selectedOptionIndex={selectedOption}
              onSelectOption={handleSelectOption}
              accentColor={segment.accentColor}
            />
          </View>

          <TouchableOpacity
            style={[SHARED_STYLES.primaryButton, !hasAnswered && styles.disabled]}
            disabled={!hasAnswered}
            onPress={handleNext}
          >
            <Text style={SHARED_STYLES.primaryButtonText}>
              {qIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={[SHARED_STYLES.card, styles.resultBox]}>
          <Text style={TYPOGRAPHY.h2}>Quiz Complete</Text>
          <Text style={[styles.scoreText, { color: segment.accentColor }]}>
            {calculateScore(answers)} / {questions.length}
          </Text>
          <Text style={TYPOGRAPHY.body}>
            You completed the {segment.title} check.
          </Text>

          <TouchableOpacity style={SHARED_STYLES.primaryButton} onPress={handleRetry}>
            <Text style={SHARED_STYLES.primaryButtonText}>Retry Quiz</Text>
          </TouchableOpacity>

          <TouchableOpacity style={SHARED_STYLES.secondaryButton} onPress={onBackToPlacards}>
            <Text style={SHARED_STYLES.secondaryButtonText}>Review Placards</Text>
          </TouchableOpacity>

          <TouchableOpacity style={SHARED_STYLES.secondaryButton} onPress={onBackToHome}>
            <Text style={SHARED_STYLES.secondaryButtonText}>All Sections</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: SPACING.xl,
  },
  backLink: {
    marginBottom: SPACING.sm,
  },
  cardWrap: {
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  resultBox: {
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  scoreText: {
    ...TYPOGRAPHY.h1,
    fontSize: 32,
  },
  disabled: {
    opacity: 0.4,
  },
});