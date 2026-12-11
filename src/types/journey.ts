import type { BrandColor, ContentImage, EditableText } from './content'

/** Um capítulo da atividade "Minha jornada na Funcional". */
export interface JourneyChapter {
  /** Identificador único, usado na URL (ex.: #/jornada-aprendizados). */
  id: string
  /** Título do capítulo, conforme a atividade original. */
  title: string
  /** Orientação exibida apenas enquanto o texto não foi preenchido. */
  guide: string
  /** Texto principal do capítulo. */
  body: EditableText
  /** Frase curta de destaque (citação, palavra-chave ou ideia central). */
  highlight: EditableText
  /** Imagem opcional. Use `null` enquanto não houver imagem. */
  image: ContentImage | null
  /** Cor de destaque do capítulo. */
  color: BrandColor
}

/** Pergunta de encerramento da atividade com a resposta do participante. */
export interface ReflectionQuestion {
  id: string
  question: string
  answer: EditableText
  color: BrandColor
}

export interface JourneyContent {
  /** Introdução da seção (título e texto de abertura). */
  intro: {
    title: string
    description: EditableText
  }
  chapters: JourneyChapter[]
  reflection: {
    title: string
    questions: ReflectionQuestion[]
    /** Frase "Para isso, uma atitude que vou começar a praticar é..." */
    commitment: {
      prompt: string
      answer: EditableText
    }
  }
}
