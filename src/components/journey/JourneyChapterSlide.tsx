import { journey } from '../../data/journey'
import { brandHex } from '../../lib/colors'
import { SlideFrame } from '../layout/SlideFrame'
import { usePresentation } from '../presentation/PresentationContext'
import { Reveal } from '../presentation/Reveal'
import { Editable } from '../ui/Editable'
import { ChapterRail } from './ChapterRail'
import { ImageSlot } from './ImageSlot'

/** Um capítulo da jornada: número, título, texto, destaque e imagem. */
export function JourneyChapterSlide({ chapterIndex }: { chapterIndex: number }) {
  const { nav } = usePresentation()
  const chapter = journey.chapters[chapterIndex]
  const color = brandHex[chapter.color]
  const number = String(chapterIndex + 1).padStart(2, '0')
  /** Textos longos usam uma fonte um pouco menor para caber na tela. */
  const isLong = (chapter.body?.length ?? 0) > 450

  return (
    <SlideFrame theme="light" label={`Capítulo ${number}: ${chapter.title}`}>
      <ChapterRail
        chapters={journey.chapters}
        current={chapterIndex}
        onSelect={(index) => nav.goToId(`jornada-${journey.chapters[index].id}`)}
      />

      <div className="mt-10 grid flex-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          {/* Em capítulos longos, o número grande é ocultado para o texto caber na tela. */}
          <Reveal className={isLong ? 'hidden' : 'flex items-end gap-5'}>
            <span
              aria-hidden
              className="font-display text-[clamp(4.5rem,11vw,9.5rem)] leading-[0.8] font-bold tracking-tighter"
              style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-forest)' }}
            >
              {number}
            </span>
            <span aria-hidden className="mb-3 h-4 w-16 rounded-full md:mb-5 md:w-24" style={{ backgroundColor: color }} />
          </Reveal>
          <Reveal delay={0.08}>
            <p className={`eyebrow mb-3 text-plum ${isLong ? 'mt-2' : 'mt-8'}`}>Capítulo {number}</p>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98] font-semibold tracking-tight text-balance">
              {chapter.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16} className="mt-8 max-w-2xl">
            <Editable value={chapter.body} hint={chapter.guide} className={`leading-relaxed text-pretty text-forest/85 ${isLong ? 'text-base md:text-lg' : 'text-lg md:text-xl'}`} />
          </Reveal>
        </div>

        {/* Coluna da direita: o destaque fica centralizado na altura do texto. */}
        <div className="flex flex-col gap-5 lg:col-span-5 lg:justify-center">
          <Reveal delay={0.22}>
            <div className="rounded-3xl p-7 md:p-9" style={{ backgroundColor: color }}>
              <p className="eyebrow mb-4 text-forest/70">Destaque</p>
              <Editable
                value={chapter.highlight}
                as="blockquote"
                hint="Uma frase curta que resuma este capítulo."
                pendingTone="on-color"
                className="font-display text-2xl leading-tight font-semibold text-forest md:text-3xl"
              />
            </div>
          </Reveal>
          {/* A imagem só aparece quando o capítulo tem `image` preenchido em journey.ts. */}
          {chapter.image && (
            <Reveal delay={0.3}>
              <ImageSlot image={chapter.image} />
            </Reveal>
          )}
        </div>
      </div>
    </SlideFrame>
  )
}