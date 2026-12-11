/**
 * Atividade 01 — Minha jornada na Funcional.
 *
 * COMO EDITAR
 * - `body`: texto principal do capítulo.
 * - `highlight`: frase curta de destaque.
 * - `image`: { src: 'assets/jornada/arquivo.jpg', alt: 'descrição' } — coloque
 *   o arquivo em public/assets/jornada/.
 * - `guide`: orientação exibida somente enquanto o capítulo não tem texto.
 *
 * Campos com `null` aparecem como "A preencher".
 */
import type { JourneyContent } from '../types/journey'

export const journey: JourneyContent = {
  intro: {
    title: 'Minha jornada na Funcional',
    description: null,
  },

  chapters: [
    {
      id: 'aprendizados',
      title: 'O que aprendi',
      guide: 'Conhecimentos, ferramentas e comportamentos que você desenvolveu.',
      body: null,
      highlight: null,
      image: null,
      color: 'lilac',
    },
    {
      id: 'desafios',
      title: 'O que me desafiou',
      guide: 'Situações difíceis e como você lidou com elas.',
      body: null,
      highlight: null,
      image: null,
      color: 'tangerine',
    },
    {
      id: 'pessoas',
      title: 'Quem fez diferença',
      guide: 'Pessoas que apoiaram sua trajetória e por quê.',
      body: null,
      highlight: null,
      image: null,
      color: 'sky',
    },
    {
      id: 'mudancas',
      title: 'O que mudou em mim',
      guide: 'Como você era no início e como se percebe hoje.',
      body: null,
      highlight: null,
      image: null,
      color: 'mint',
    },
    {
      id: 'proximos-passos',
      title: 'Próximos passos',
      guide: 'Objetivos e caminhos que você pretende seguir.',
      body: null,
      highlight: null,
      image: null,
      color: 'plum',
    },
  ],

  reflection: {
    title: 'Reflexões finais',
    questions: [
      {
        id: 'conselho',
        question: 'Que conselho você daria ao jovem aprendiz do seu primeiro dia?',
        answer: null,
        color: 'lime',
      },
      {
        id: 'reconhecimento',
        question: 'Nos próximos meses, quero ser reconhecido(a) por...',
        answer: null,
        color: 'lilac',
      },
    ],
    commitment: {
      prompt: 'Para isso, uma atitude que vou começar a praticar é...',
      answer: null,
    },
  },
}
