// Sistema de Cores - Toca do Twister
// Design System "Minimalista Quente": base quente monocromática + acento sálvia
export const colors = {
  // Verde Sálvia dessaturado - único acento de marca
  sageGreen: '#6F8266',

  // Âmbar suave - reservado a avisos e semântica de warning
  mustardYellow: '#C99A35',

  // Bone - fundo quente
  offWhite: '#FAF7F2',

  // Ink quente - textos e títulos
  leadGray: '#33302A',

  // Névoa - detalhes de higiene e limpeza
  babyBlue: '#E9EEEF',

  // Superfícies e traços
  card: '#F1ECE2',
  card2: '#EAE3D6',
  line: '#E3DCCD',
  soft: '#7C766A',
  sageTint: '#E6EBE0',
  mustardTint: '#F1E3BC',
  dangerTint: '#F2E0D9',

  // Variações e utilitários
  white: '#FDFCF9',
  black: '#22201B',

  // Cores semânticas
  success: '#6F8266',
  warning: '#C99A35',
  error: '#A8503C',
  info: '#E9EEEF',
} as const

export type ColorKey = keyof typeof colors

export default colors