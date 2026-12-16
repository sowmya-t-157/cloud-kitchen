import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xxl,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  badge: {
    width: 96,
    height: 96,
    borderRadius: theme.spacing.radius.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
  },
  badgeText: {
    fontSize: theme.typography.size.heading,
    fontFamily: theme.typography.fontFamily.primary,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textPrimary,
  },
  brand: {
    fontSize: theme.typography.size.title,
    fontFamily: theme.typography.fontFamily.primary,
    lineHeight: theme.typography.lineHeight.title,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  tagline: {
    fontSize: theme.typography.size.body,
    fontFamily: theme.typography.fontFamily.primary,
    lineHeight: theme.typography.lineHeight.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    maxWidth: 320,
  },
  actions: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  secondaryAction: {
    marginTop: theme.spacing.md,
  },
  footer: {
    marginTop: theme.spacing.lg,
    textAlign: 'center',
    color: theme.colors.textSecondary,
    fontSize: theme.typography.size.label,
    fontFamily: theme.typography.fontFamily.primary,
  },
});
