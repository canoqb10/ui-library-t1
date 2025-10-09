import colors from './src/tokens/colors';
import spacing from './src/tokens/spacing';
import breakpoints from './src/tokens/breakpoints';

export default {
  prefix: 'lib-',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors,
      spacing,
      breakpoints,
    },
  },
  plugins: [
     function({ addComponents, theme }) {
      addComponents({
        '.btn-base': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: theme('spacing.2'),
          fontFamily: theme('fontFamily.sans'),
          fontWeight: theme('fontWeight.medium'),
          borderRadius: theme('borderRadius.md'),
          border: 'none',
          backgroundColor: theme('colors.primary.500'),
          cursor: 'pointer',
          transition: `all ${theme('transitionDuration.DEFAULT')} ease-in-out`,
          textDecoration: 'none',
          userSelect: 'none',
          outline: 'none',
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: theme('colors.primary.500'),
            outlineOffset: '2px',
          },
        },
      });
    },
  ],
}