import { StyleSheet, Platform } from 'react-native';

export const COLORS = {
  // Core surfaces
  background: '#0F172A',     // Deep slate background
  surface: '#1E293B',        // Elevated card surface
  surfaceAlt: '#273549',     // Secondary panel / option background
  border: '#334155',         // Subtle hairline borders

  // Brand & section accents
  primary: '#38BDF8',        // Sky blue for primary actions & highlights
  primaryDark: '#0284C7',    // Pressed / high-contrast accent
  fundamental: '#818CF8',    // Indigo accent for Fundamental Rights
  emergency: '#F87171',      // Coral/red accent for Emergency Rights
  student: '#34D399',        // Emerald accent for Student Rights

  // Text hierarchy
  textPrimary: '#F8FAFC',    // High-contrast main text
  textSecondary: '#CBD5E1',  // Supporting body text
  textMuted: '#94A3B8',      // Captions, metadata, hints
  textOnAccent: '#082F49',   // Dark text on bright primary buttons

  // Quiz & status feedback
  successBg: '#064E3B',
  successBorder: '#10B981',
  successText: '#A7F3D0',

  errorBg: '#7F1D1D',
  errorBorder: '#EF4444',
  errorText: '#FECACA',

  warningBg: '#451A03',
  warningBorder: '#F59E0B',
  warningText: '#FDE68A',
};

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const TYPOGRAPHY = {
  fontFamily: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
  h1: {
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 32,
    color: COLORS.textPrimary,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    color: COLORS.textPrimary,
  },
  h3: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: COLORS.textPrimary,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    color: COLORS.textMuted,
  },
  button: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
};

export const SHARED_STYLES = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.textOnAccent,
  },
  secondaryButton: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 12,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.textPrimary,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});