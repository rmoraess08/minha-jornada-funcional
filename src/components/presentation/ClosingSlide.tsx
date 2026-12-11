import { RotateCcw } from 'lucide-react'
import { closing, presenter } from '../../data/presentation'
import { SlideFrame } from '../layout/SlideFrame'
import { BrandLogo } from '../ui/BrandLogo'
import { BrandShapes } from '../ui/BrandShapes'
import { Button } from '../ui/Button'
import { Editable } from '../ui/Editable'
import { usePresentation } from './PresentationContext'
import { Reveal } from './Reveal'

/** Seção 05 — Encerramento. Textos em src/data/presentation.ts (closing). */
export function ClosingSlide() {
  const { nav } = usePresentation()

  return (
    <SlideFrame
      theme="dark"
      label="Encerramento"
      className="justify-center-safe"
    >
      <BrandShapes variant="ribbon" delay={0.1} className="mb-12 w-full max-w-3xl md:mb-16" />

      <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow mb-6 text-lime">{closing.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Editable
              value={closing.reflection}
              as="blockquote"
              hint="Reflexão final: uma frase que resuma sua experiência."
              pendingSize="lg"
              className="font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[1] font-semibold tracking-tight text-balance"
            />
          </Reveal>
          <Reveal delay={0.2} className="mt-8 max-w-2xl">
            <Editable
              value={closing.message}
              hint="Mensagem sobre aprendizado e evolução."
              className="text-lg text-pretty text-paper/80 md:text-xl"
            />
          </Reveal>
        </div>

        <Reveal delay={0.3} className="lg:col-span-4">
          <div className="rounded-3xl bg-lime p-7 text-forest md:p-8">
            <Editable
              value={closing.thanks}
              hint="Mensagem de agradecimento."
              pendingTone="on-color"
              className="font-display text-3xl leading-tight font-semibold md:text-4xl"
            />
            <div className="mt-8 border-t border-forest/15 pt-5">
              <p className="font-display text-xl font-semibold">{presenter.name}</p>
              <p className="text-sm opacity-75">{presenter.role}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.45} className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-paper/10 pt-8">
        <BrandLogo theme="dark" withTagline className="w-44 md:w-52" />
        <Button variant="secondary" onClick={() => nav.goTo(0)}>
          <RotateCcw aria-hidden className="size-4" />
          Voltar ao início
        </Button>
      </Reveal>
    </SlideFrame>
  )
}
