import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

/** Aviso discreto (ex.: "dados de exemplo"). */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-2xl border border-tangerine/40 bg-tangerine/10 px-4 py-2.5 text-sm text-paper/90 on-light:border-tangerine/70 on-light:bg-tangerine/15 on-light:text-forest"
    >
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-tangerine on-light:text-forest" />
      <div>{children}</div>
    </div>
  )
}
