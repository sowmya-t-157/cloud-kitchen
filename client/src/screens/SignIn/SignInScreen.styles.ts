import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
  formError: {
    color: theme.colors.error,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.label,
    marginTop: theme.spacing.sm,
  },
  processing: {
    color: theme.colors.textSecondary,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.size.label,
    marginTop: theme.spacing.sm,
  },
  linkRow: {
    marginTop: theme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  linkText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.size.label,
    fontFamily: theme.typography.fontFamily.primary,
  },
  linkAction: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.size.label,
    fontFamily: theme.typography.fontFamily.primary,
    fontWeight: theme.typography.weight.semibold,
  },
});
