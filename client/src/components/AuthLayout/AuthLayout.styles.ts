import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.lg,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.spacing.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    fontSize: theme.typography.size.heading,
    fontFamily: theme.typography.fontFamily.primary,
    lineHeight: theme.typography.lineHeight.heading,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.size.body,
    fontFamily: theme.typography.fontFamily.primary,
    lineHeight: theme.typography.lineHeight.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  body: {
    width: '100%',
  },
  footer: {
    marginTop: theme.spacing.lg,
  },
});
