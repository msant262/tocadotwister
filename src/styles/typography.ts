// Sistema de Tipografia - Toca do Twister
// Design System "Minimalista Quente": Satoshi (display + corpo) + JetBrains Mono (dados)
export const typography = {
  // Fontes
  fontFamily: {
    heading: "'Satoshi', system-ui, -apple-system, sans-serif",
    body: "'Satoshi', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },

  // Tamanhos (Mobile First)
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },

  // Pesos
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },

  // Line heights
  lineHeight: {
    tight: 1.08,
    normal: 1.65,
    relaxed: 1.75,
  },

  // Tracking
  letterSpacing: {
    display: '-0.03em',
    heading: '-0.02em',
    label: '0.16em',
  },
} as const

export type FontSizeKey = keyof typeof typography.fontSize
export type FontWeightKey = keyof typeof typography.fontWeight

export default typography