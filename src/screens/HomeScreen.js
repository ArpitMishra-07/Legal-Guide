import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SHARED_STYLES, SPACING, TYPOGRAPHY } from '../theme';

export default function HomeScreen({ sections, quizScores, onSelectSegment }) {
  return (
    <ScrollView style={SHARED_STYLES.screenContainer} contentContainerStyle={styles.content}>
      <Text style={TYPOGRAPHY.h1}>Legal Rights Guide</Text>
      <Text style={styles.subtitle}>
        Learn rights with placards and test each segment with MCQs.
      </Text>

      {sections.map((section) => (
        <View key={section.id} style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <View style={[styles.dot, { backgroundColor: section.accentColor }]} />
            <Text style={TYPOGRAPHY.h2}>{section.title}</Text>
          </View>
          <Text style={styles.sectionDesc}>{section.subtitle}</Text>

          {section.segments.map((segment) => {
            const scoreData = quizScores?.[segment.id];
            return (
              <TouchableOpacity
                key={segment.id}
                style={styles.segmentCard}
                onPress={() => onSelectSegment(section.id, segment.id)}
              >
                <View style={styles.row}>
                  <Text style={TYPOGRAPHY.h3}>{segment.title}</Text>
                  {scoreData ? (
                    <Text style={[styles.scoreTag, { color: section.accentColor }]}>
                      {scoreData.score}/{scoreData.total}
                    </Text>
                  ) : null}
                </View>

                <Text style={styles.segmentSummary}>{segment.summary}</Text>

                <Text style={TYPOGRAPHY.caption}>
                  {segment.placards.length} placards · {segment.mcqs.length} MCQs
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: SPACING.xl,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  sectionBlock: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: RADIUS.pill,
  },
  sectionDesc: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  segmentCard: {
    ...SHARED_STYLES.card,
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreTag: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
  },
  segmentSummary: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
});