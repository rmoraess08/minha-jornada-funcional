/**
 * Tipos compartilhados de conteúdo.
 *
 * Convenção do projeto: um campo de texto com valor `null` significa
 * "conteúdo ainda não preenchido". A interface mostra automaticamente um
 * bloco identificado como "A preencher" no lugar dele.
 */

/** Texto editável. `null` = ainda não preenchido. */
export type EditableText = string | null

/** Cores da paleta oficial disponíveis para áreas, capítulos e destaques. */
export type BrandColor = 'lime' | 'sand' | 'lilac' | 'sky' | 'mint' | 'plum' | 'tangerine'

/** Imagem opcional. Coloque o arquivo em public/assets/ e informe o caminho relativo. */
export interface ContentImage {
  /** Caminho relativo à pasta public/, ex.: "assets/jornada/primeiro-dia.jpg" */
  src: string
  /** Descrição da imagem para acessibilidade. */
  alt: string
  /** Legenda opcional exibida abaixo da imagem. */
  caption?: string
}
