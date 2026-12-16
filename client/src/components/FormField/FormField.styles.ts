import { Platform, StyleSheet, TextStyle } from 'react-native';
import { theme } from '../../theme';

const webInputReset = Platform.OS === 'web' ? ({ outlineStyle: 'none' } as unknown as TextStyle) : {};

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.typography.size.label,
    lineHeight: theme.typography.lineHeight.label,
    fontFamily: theme.typography.fontFamily.primary,
    fontWeight: theme.typography.weight.medium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  inputRow: {
    minHeight: theme.spacing.inputHeight,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.spacing.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputRowError: {
    borderColor: theme.colors.error,
  },
  input: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.size.body,
    fontFamily: theme.typography.fontFamily.primary,
    paddingVertical: theme.spacing.sm,
    borderWidth: 0,
    ...webInputReset,
  },
  toggle: {
    paddingLeft: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    minWidth: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    marginTop: theme.spacing.xs,
    color: theme.colors.error,
    fontSize: theme.typography.size.small,
    lineHeight: theme.typography.lineHeight.small,
    fontFamily: theme.typography.fontFamily.primary,
  },
});
