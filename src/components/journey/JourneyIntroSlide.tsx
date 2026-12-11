import { ArrowRight } from 'lucide-react'
import { journey } from '../../data/journey'
import { brandHex } from '../../lib/colors'
import { SlideFrame } from '../layout/SlideFrame'
import { usePresentation } from '../presentation/PresentationContext'
import { Reveal } from '../presentation/Reveal'
import { Editable } from '../ui/Editable'

/** Abertura da Atividade 01: apresenta os capítulos como um sumário editorial. */
export function JourneyIntroSlide() {
  const { nav } = usePresentation()

  return (
    <SlideFrame
      theme="light"
      label={journey.intro.title}
      className="justify-center-safe"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-4 text-plum">Atividade 01</p>
            <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] font-semibold tracking-tight text-balance">
              {journey.intro.title}
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-8 max-w-md">
            <Editable
              value={journey.intro.description}
              hint="Texto de introdução da sua jornada (quando começou, qual era sua expectativa)."
              className="text-lg text-pretty text-forest/80"
            />
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-7">
          <ol className="border-t border-forest/15">
            {journey.chapters.map((chapter, index) => (
              <li key={chapter.id} className="border-b border-forest/15">
                <button
                  type="button"
                  onClick={() => nav.goToId(`jornada-${chapter.id}`)}
                  className="group flex w-full cursor-pointer items-center gap-5 py-5 text-left md:gap-8 md:py-6"
                >
                  <span className="w-10 font-display text-sm font-semibold tabular-nums opacity-50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden
                    className="size-3.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150"
                    style={{ backgroundColor: brandHex[chapter.color] }}
                  />
                  <span className="flex-1 font-display text-2xl font-semibold tracking-tight md:text-4xl">{chapter.title}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-6 shrink-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
