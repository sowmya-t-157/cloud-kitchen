import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
  base: {
    minHeight: theme.spacing.buttonHeight,
    borderRadius: theme.spacing.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.primary,
  },
  pressed: {
    opacity: 0.9,
  },
  label: {
    fontSize: theme.typography.size.body,
    fontFamily: theme.typography.fontFamily.primary,
    lineHeight: theme.typography.lineHeight.body,
    fontWeight: theme.typography.weight.semibold,
  },
  primaryLabel: {
    color: theme.colors.textPrimary,
  },
  secondaryLabel: {
    color: theme.colors.primaryDark,
  },
});
