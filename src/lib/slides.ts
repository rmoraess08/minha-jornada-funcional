/**
 * Monta a sequência linear de slides a partir dos arquivos de dados.
 * Para mudar a ordem das seções, altere a função abaixo.
 * Para adicionar capítulos à jornada, basta editar src/data/journey.ts.
 */
import { journey } from '../data/journey'
import type { Slide } from '../types/presentation'

export function buildSlides(): Slide[] {
  return [
    { id: 'abertura', section: 'abertura', kind: 'opening', theme: 'dark', title: 'Abertura' },
    {
      id: 'jornada',
      section: 'jornada',
      kind: 'journey-intro',
      theme: 'light',
      title: journey.intro.title,
    },
    ...journey.chapters.map(
      (chapter, chapterIndex): Slide => ({
        id: `jornada-${chapter.id}`,
        section: 'jornada',
        kind: 'journey-chapter',
        theme: 'light',
        title: chapter.title,
        chapterIndex,
      }),
    ),
    {
      id: 'jornada-reflexao',
      section: 'jornada',
      kind: 'journey-reflection',
      theme: 'dark',
      title: journey.reflection.title,
    },
    { id: 'mapa', section: 'mapa', kind: 'company-map', theme: 'dark', title: 'Mapa da empresa' },
    { id: 'conexoes', section: 'conexoes', kind: 'connections', theme: 'light', title: 'Conexões' },
    { id: 'encerramento', section: 'encerramento', kind: 'closing', theme: 'dark', title: 'Encerramento' },
  ]
}
