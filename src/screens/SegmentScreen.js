import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SHARED_STYLES, SPACING, TYPOGRAPHY } from '../theme';
import PlacardCard from '../components/PlacardCard';

export default function SegmentScreen({
  sectionTitle,
  segment,
  onBack,
  onStartQuiz,
}) {
  const [cardIndex, setCardIndex] = useState(0);

  useEffect(() => {
    setCardIndex(0);
  }, [segment?.id]);

  const placards = segment?.placards || [];
  const currentPlacard = placards[cardIndex];
  const accentColor = segment?.accentColor;

  return (
    <ScrollView style={SHARED_STYLES.screenContainer} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack} style={styles.backLink}>
        <Text style={TYPOGRAPHY.caption}>← Back to Sections</Text>
      </TouchableOpacity>

      <Text style={TYPOGRAPHY.caption}>{sectionTitle}</Text>
      <Text style={TYPOGRAPHY.h1}>{segment.title}</Text>
      <Text style={styles.summary}>{segment.summary}</Text>

      <PlacardCard
        placard={currentPlacard}
        index={cardIndex}
        total={placards.length}
        accentColor={accentColor}
      />

      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, cardIndex === 0 && styles.disabled]}
          disabled={cardIndex === 0}
          onPress={() => setCardIndex((i) => Math.max(0, i - 1))}
        >
          <Text style={SHARED_STYLES.secondaryButtonText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navBtn, cardIndex >= placards.length - 1 && styles.disabled]}
          disabled={cardIndex >= placards.length - 1}
          onPress={() => setCardIndex((i) => Math.min(placards.length - 1, i + 1))}
        >
          <Text style={SHARED_STYLES.secondaryButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={SHARED_STYLES.primaryButton} onPress={onStartQuiz}>
        <Text style={SHARED_STYLES.primaryButtonText}>
          Start Segment Quiz ({segment.mcqs?.length || 0} MCQs)
        </Text>
      </TouchableOpacity>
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
  summary: {
    ...TYPOGRAPHY.body,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  navRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  navBtn: {
    ...SHARED_STYLES.secondaryButton,
    flex: 1,
  },
  disabled: {
    opacity: 0.4,
  },
});