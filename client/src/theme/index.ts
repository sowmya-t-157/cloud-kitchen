import type { TextStyle } from 'react-native';
import colors from './colors.json';
import spacing from './spacing.json';
import typography from './typography.json';

export const theme = {
  colors,
  spacing,
  typography: {
    ...typography,
    weight: {
      regular: typography.weight.regular as TextStyle['fontWeight'],
      medium: typography.weight.medium as TextStyle['fontWeight'],
      semibold: typography.weight.semibold as TextStyle['fontWeight'],
      bold: typography.weight.bold as TextStyle['fontWeight'],
    },
  },
} as const;

export type AppTheme = typeof theme;
