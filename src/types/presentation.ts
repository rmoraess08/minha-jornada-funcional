import type { EditableText } from './content'

/** Identificadores das grandes seções da apresentação. */
export type SectionId = 'abertura' | 'jornada' | 'mapa' | 'conexoes' | 'encerramento'

export interface SectionMeta {
  id: SectionId
  /** Número exibido no menu (ex.: "01"). */
  number: string
  /** Nome curto exibido no menu. */
  label: string
}

/** Tema visual de um slide: define cores do fundo, textos e logotipo. */
export type SlideTheme = 'dark' | 'light'

/** Um slide da apresentação. A lista completa é montada em src/lib/slides.ts. */
export type Slide =
  | { id: string; section: 'abertura'; kind: 'opening'; theme: SlideTheme; title: string }
  | { id: string; section: 'jornada'; kind: 'journey-intro'; theme: SlideTheme; title: string }
  | {
      id: string
      section: 'jornada'
      kind: 'journey-chapter'
      theme: SlideTheme
      title: string
      chapterIndex: number
    }
  | { id: string; section: 'jornada'; kind: 'journey-reflection'; theme: SlideTheme; title: string }
  | { id: string; section: 'mapa'; kind: 'company-map'; theme: SlideTheme; title: string }
  | { id: string; section: 'conexoes'; kind: 'connections'; theme: SlideTheme; title: string }
  | { id: string; section: 'encerramento'; kind: 'closing'; theme: SlideTheme; title: string }

export interface PresenterInfo {
  name: string
  role: string
  company: string
}

export interface OpeningContent {
  title: string
  subtitle: string
  startLabel: string
  activities: { section: SectionId; label: string; title: string; description: string }[]
}

export interface ClosingContent {
  eyebrow: string
  reflection: EditableText
  message: EditableText
  thanks: EditableText
}
