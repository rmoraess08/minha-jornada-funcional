/**
 * Textos gerais da apresentação: apresentador, abertura, títulos das seções
 * e encerramento.
 *
 * Para editar: altere os textos entre aspas. Campos com `null` aparecem na
 * tela como "A preencher" até receberem um texto.
 */
import type { ClosingContent, OpeningContent, PresenterInfo, SectionMeta } from '../types/presentation'

export const presenter: PresenterInfo = {
  name: 'Richard Moraes',
  role: 'Jovem Aprendiz de Tecnologia',
  company: 'Funcional',
}

/** Ordem e nomes das seções exibidas no menu. */
export const sections: SectionMeta[] = [
  { id: 'abertura', number: '01', label: 'Abertura' },
  { id: 'jornada', number: '02', label: 'Minha jornada' },
  { id: 'mapa', number: '03', label: 'Mapa da empresa' },
  { id: 'conexoes', number: '04', label: 'Conexões' },
  { id: 'encerramento', number: '05', label: 'Encerramento' },
]

export const opening: OpeningContent = {
  title: 'Minha jornada & a Funcional',
  subtitle: 'Uma experiência sobre aprendizado, evolução e conexões.',
  startLabel: 'Iniciar apresentação',
  activities: [
    {
      section: 'jornada',
      label: 'Atividade 01',
      title: 'Minha jornada na Funcional',
      description: 'O que aprendi, o que me desafiou e os próximos passos.',
    },
    {
      section: 'mapa',
      label: 'Atividade 02',
      title: 'Mapa da empresa',
      description: 'Como as áreas funcionam e se conectam.',
    },
  ],
}

/** Textos de cabeçalho das seções 03 e 04. */
export const companyMapIntro = {
  eyebrow: 'Atividade 02 · Mapa da empresa',
  title: 'Como a Funcional se organiza',
  description: 'Selecione uma área para ver sua finalidade, responsabilidades e relações.',
}

export const connectionsIntro = {
  eyebrow: 'Atividade 02 · Conexões entre as áreas',
  title: 'Do processo ao cliente',
  description: 'Fluxos de trabalho: onde começam, por onde passam e o que entregam.',
}

export const closing: ClosingContent = {
  eyebrow: 'Encerramento',
  /** Reflexão final (frase principal, em destaque). */
  reflection: null,
  /** Mensagem sobre aprendizado e evolução. */
  message: null,
  /** Agradecimento. */
  thanks: 'Obrigado pela oportunidade.',
}
