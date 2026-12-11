import type { BrandColor } from '../types/content'

/** Valores hexadecimais da paleta oficial. */
export const brandHex: Record<BrandColor, string> = {
  lime: '#f2fe8e',
  sand: '#d4d2b9',
  lilac: '#ccb3f4',
  sky: '#bbdeff',
  mint: '#92cbaa',
  plum: '#b56f94',
  tangerine: '#fcaf5d',
}

/** Nomes das cores em português (legendas e acessibilidade). */
export const brandColorName: Record<BrandColor, string> = {
  lime: 'Amarelo',
  sand: 'Bege',
  lilac: 'Lilás',
  sky: 'Azul',
  mint: 'Verde claro',
  plum: 'Roxo',
  tangerine: 'Laranja',
}

/** Cor do texto sobre um fundo de cor da paleta: sempre o verde escuro (alto contraste). */
export const ON_BRAND_TEXT = '#0b2426'
