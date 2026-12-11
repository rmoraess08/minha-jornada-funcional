import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { opening, presenter } from '../../data/presentation'
import { SlideFrame } from '../layout/SlideFrame'
import { BrandLogo } from '../ui/BrandLogo'
import { BrandShapes } from '../ui/BrandShapes'
import { Button } from '../ui/Button'
import { usePresentation } from './PresentationContext'
import { Reveal } from './Reveal'

/** Divide o título no "&" para destacá-lo em amarelo. */
function TitleWithAmpersand({ title }: { title: string }) {
  const [before, after] = title.split('&')
  if (after === undefined) return <>{title}</>
  return (
    <>
      {before.trim()}
      <br />
      <span className="text-lime">&amp;</span> {after.trim()}
    </>
  )
}

/** Seção 01 — Abertura. */
export function OpeningSlide() {
  const { nav } = usePresentation()

  return (
    <SlideFrame
      theme="dark"
      label="Abertura"
      className="justify-center-safe"
      background={
        <>
          <BrandShapes
            variant="stair"
            delay={0.25}
            className="absolute top-1/2 -right-24 w-[min(62vw,760px)] -translate-y-1/2 opacity-90 max-lg:hidden"
          />
          <div className="absolute inset-y-0 left-[64%] hidden w-px bg-paper/8 lg:block" />
        </>
      }
    >
      <div className="max-w-3xl lg:max-w-[62%]">
        <Reveal>
          <BrandLogo theme="dark" withTagline className="mb-8 w-44 md:mb-10 md:w-52" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-paper/70">
            <span className="text-lime">{presenter.name}</span>
            <span aria-hidden className="h-px w-6 bg-paper/30" />
            {presenter.role}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <h1 className="font-display text-[clamp(2.9rem,6.6vw,6.5rem)] leading-[0.94] font-semibold tracking-[-0.03em]">
            <TitleWithAmpersand title={opening.title} />
          </h1>
        </Reveal>

        <Reveal delay={0.28}>
          <p className="mt-6 max-w-lg text-lg text-pretty text-paper/75 md:text-xl">{opening.subtitle}</p>
        </Reveal>

        <Reveal delay={0.36} className="mt-8">
          <Button size="lg" onClick={nav.next}>
            {opening.startLabel}
            <ArrowRight aria-hidden className="size-5" />
          </Button>
        </Reveal>

        <Reveal delay={0.46} className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          {opening.activities.map((activity) => (
            <button
              key={activity.section}
              type="button"
              onClick={() => nav.goToId(activity.section)}
              className="group flex cursor-pointer flex-col rounded-3xl border border-paper/12 bg-forest/60 p-5 text-left backdrop-blur-sm transition-colors duration-300 hover:border-lime/60 hover:bg-forest-soft"
            >
              <span className="flex items-center justify-between">
                <span className="eyebrow text-lime">{activity.label}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 text-paper/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                />
              </span>
              <span className="mt-3 font-display text-xl font-semibold">{activity.title}</span>
              <span className="mt-1 text-sm text-paper/65">{activity.description}</span>
            </button>
          ))}
        </Reveal>
      </div>
    </SlideFrame>
  )
}
