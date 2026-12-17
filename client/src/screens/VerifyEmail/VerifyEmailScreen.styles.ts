import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
  email: {
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.body,
    fontWeight: theme.typography.weight.semibold,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  message: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.label,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  error: {
    color: theme.colors.error,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.label,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  processing: {
    color: theme.colors.textSecondary,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.label,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  spacer: {
    height: theme.spacing.sm,
  },
});
