import { brandHex } from '../../lib/colors'
import type { JourneyChapter } from '../../types/journey'

interface ChapterRailProps {
  chapters: JourneyChapter[]
  current: number
  onSelect: (index: number) => void
}

/** Linha do tempo dos capítulos: mostra o progresso e permite pular entre eles. */
export function ChapterRail({ chapters, current, onSelect }: ChapterRailProps) {
  return (
    <nav aria-label="Capítulos da jornada">
      <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${chapters.length}, minmax(0, 1fr))` }}>
        {chapters.map((chapter, index) => {
          const state = index === current ? 'current' : index < current ? 'done' : 'next'
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={state === 'current' ? 'step' : undefined}
                aria-label={`Capítulo ${index + 1}: ${chapter.title}`}
                className="group w-full cursor-pointer text-left"
              >
                <span className="block h-1.5 overflow-hidden rounded-full bg-forest/10">
                  <span
                    className="block h-full rounded-full transition-all duration-500 ease-out-soft"
                    style={{
                      width: state === 'next' ? '0%' : '100%',
                      backgroundColor: state === 'current' ? brandHex[chapter.color] : 'var(--color-forest)',
                      opacity: state === 'done' ? 0.35 : 1,
                    }}
                  />
                </span>
                <span
                  className={`mt-2.5 hidden text-xs font-semibold transition-opacity md:block ${
                    state === 'current' ? 'opacity-100' : 'opacity-45 group-hover:opacity-80'
                  }`}
                >
                  <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <span className="ml-1.5 font-medium">{chapter.title}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
