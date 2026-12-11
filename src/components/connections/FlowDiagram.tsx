import { ArrowDown, ArrowRight, HeartHandshake } from 'lucide-react'
import { Fragment } from 'react'
import { Editable } from '../ui/Editable'
import { FlowStepCard } from './FlowStepCard'
import type { ResolvedStep } from './flow-utils'

interface FlowDiagramProps {
  steps: ResolvedStep[]
  customerOutcome: string | null
  /** Índice destacado durante a reprodução (steps.length = resultado). null = nenhum. */
  activeIndex: number | null
}

function Connector() {
  return (
    <div aria-hidden className="grid shrink-0 place-items-center text-forest/40 max-lg:py-1 lg:w-10">
      <ArrowRight className="hidden size-6 lg:block" />
      <ArrowDown className="size-6 lg:hidden" />
    </div>
  )
}

/** Diagrama do fluxo: etapas → resultado para o cliente. */
export function FlowDiagram({ steps, customerOutcome, activeIndex }: FlowDiagramProps) {
  const outcomeIndex = steps.length
  const isDimmed = (i: number) => activeIndex !== null && activeIndex !== i

  return (
    <ol className="flex flex-col items-stretch lg:flex-row" aria-label="Etapas do fluxo">
      {steps.map((resolved, i) => (
        <Fragment key={i}>
          <li className="min-w-0 lg:flex-1">
            <FlowStepCard resolved={resolved} position={i + 1} active={activeIndex === i} dimmed={isDimmed(i)} />
          </li>
          <Connector />
        </Fragment>
      ))}

      <li className="min-w-0 lg:flex-[1.15]">
        <article
          className={`flex h-full flex-col rounded-3xl bg-forest p-6 text-paper transition-[opacity,transform] duration-300 ${
            activeIndex === outcomeIndex ? 'lg:-translate-y-1.5' : ''
          } ${isDimmed(outcomeIndex) ? 'opacity-40' : 'opacity-100'}`}
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-lime text-forest">
            <HeartHandshake aria-hidden className="size-5" />
          </span>
          <h3 className="mt-5 font-display text-2xl leading-tight font-semibold">Resultado para o cliente</h3>
          <div className="mt-4 flex-1">
            <Editable
              value={customerOutcome}
              hint="O que o cliente percebe ao final do fluxo."
              pendingSize="sm"
              pendingTone="on-dark"
              className="text-base leading-relaxed text-paper/85"
            />
          </div>
        </article>
      </li>
    </ol>
  )
}
