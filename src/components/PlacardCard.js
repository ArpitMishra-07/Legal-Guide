import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SHARED_STYLES, SPACING, TYPOGRAPHY } from '../theme';
import { DISCLAIMER_TEXT } from '../data/legalData';

export default function PlacardCard({
  placard,
  index,
  total,
  accentColor = COLORS.primary,
}) {
  if (!placard) {
    return null;
  }

  return (
    <View style={[styles.card, { borderTopColor: accentColor, borderTopWidth: 4 }]}>
      <View style={styles.topRow}>
        <View
          style={[
            SHARED_STYLES.badge,
            { backgroundColor: `${accentColor}22` },
          ]}
        >
          <Text style={[SHARED_STYLES.badgeText, { color: accentColor }]}>
            {placard.badge || 'Legal Right'}
          </Text>
        </View>

        {typeof index === 'number' && typeof total === 'number' && (
          <Text style={TYPOGRAPHY.caption}>
            Card {index + 1} of {total}
          </Text>
        )}
      </View>

      <Text style={styles.title}>{placard.title}</Text>

      <View style={styles.sectionBox}>
        <Text style={styles.sectionLabel}>THE RULE</Text>
        <Text style={TYPOGRAPHY.body}>{placard.rule}</Text>
      </View>

      {placard.keyTakeaway ? (
        <View style={styles.takeawayBox}>
          <Text style={[styles.takeawayLabel, { color: accentColor }]}>
            KEY TAKEAWAY
          </Text>
          <Text style={styles.takeawayText}>{placard.keyTakeaway}</Text>
        </View>
      ) : null}

      <Text style={styles.disclaimer}>{DISCLAIMER_TEXT}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...SHARED_STYLES.card,
    padding: SPACING.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h2,
    marginBottom: SPACING.md,
  },
  sectionBox: {
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
  },
  takeawayBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  takeawayLabel: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
  },
  takeawayText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  disclaimer: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    lineHeight: 15,
    color: COLORS.textMuted,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
});