import * as colors from './colors';
import * as spacing from './spacing';
import * as breakpoints from './breakpoints';


export const theme = {
  colors,
  spacing,
  breakpoints
} as const;

export type Theme = typeof theme;