import { TriangleAlert } from 'lucide-react'
import { brandHex } from '../../lib/colors'
import { Editable } from '../ui/Editable'
import { roleLabel, type ResolvedStep } from './flow-utils'

interface FlowStepCardProps {
  resolved: ResolvedStep
  position: number
  /** Destaque durante a reprodução do fluxo. */
  active: boolean
  dimmed: boolean
}

/** Cartão de uma etapa do fluxo (origem, intermediária ou destino). */
export function FlowStepCard({ resolved, position, active, dimmed }: FlowStepCardProps) {
  const { step, name, color, missing } = resolved
  const accent = color ? brandHex[color] : 'transparent'

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-paper p-6 transition-[opacity,transform,box-shadow,border-color] duration-300 ${
        active ? 'border-forest shadow-[0_18px_40px_-20px_rgba(11,36,38,0.55)] lg:-translate-y-1.5' : 'border-forest/12'
      } ${dimmed ? 'opacity-40' : 'opacity-100'}`}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-2" style={{ backgroundColor: accent }} />
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow rounded-full bg-forest/6 px-2.5 py-1 text-forest/75">{roleLabel[step.role]}</span>
        <span className="font-display text-sm font-semibold tabular-nums text-forest/40">{String(position).padStart(2, '0')}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl leading-tight font-semibold">{name}</h3>
      {missing && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-plum">
          <TriangleAlert aria-hidden className="size-4" />
          Área não encontrada em company-areas.ts
        </p>
      )}
      <div className="mt-4 flex-1">
        <Editable value={step.description} hint="O que acontece nesta etapa." pendingSize="sm" className="text-base leading-relaxed text-forest/80" />
      </div>
    </article>
  )
}
