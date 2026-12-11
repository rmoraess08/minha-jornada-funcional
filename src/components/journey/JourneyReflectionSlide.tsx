import { journey } from '../../data/journey'
import { brandHex } from '../../lib/colors'
import { SlideFrame } from '../layout/SlideFrame'
import { Reveal } from '../presentation/Reveal'
import { Editable } from '../ui/Editable'
import { SectionHeader } from '../ui/SectionHeader'

/** Encerramento da Atividade 01: as duas perguntas e o compromisso de atitude. */
export function JourneyReflectionSlide() {
  const { reflection } = journey

  return (
    <SlideFrame theme="dark" label={reflection.title}>
      <Reveal>
        <SectionHeader eyebrow="Atividade 01 · Encerramento" title={reflection.title} />
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
        {reflection.questions.map((item, index) => (
          <Reveal key={item.id} delay={0.1 + index * 0.08}>
            <article className="flex h-full flex-col rounded-3xl border border-paper/12 bg-forest-soft p-7 md:p-8">
              <div className="flex items-center gap-3">
                <span aria-hidden className="size-3 rounded-full" style={{ backgroundColor: brandHex[item.color] }} />
                <span className="eyebrow text-paper/60">Pergunta {index + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl leading-tight font-semibold text-balance md:text-3xl">{item.question}</h3>
              <div className="mt-6 flex-1">
                <Editable value={item.answer} hint="Sua resposta." className="text-lg leading-relaxed text-paper/85" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3} className="mt-5">
        <article className="rounded-3xl bg-lime p-7 text-forest md:p-8">
          <p className="font-display text-2xl leading-tight font-semibold md:text-3xl">{reflection.commitment.prompt}</p>
          <div className="mt-4">
            <Editable
              value={reflection.commitment.answer}
              hint="A atitude que você vai começar a praticar."
              pendingTone="on-color"
              className="text-lg md:text-xl"
            />
          </div>
        </article>
      </Reveal>
    </SlideFrame>
  )
}
