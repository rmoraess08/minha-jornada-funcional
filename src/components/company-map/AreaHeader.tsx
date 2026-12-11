import { brandHex } from '../../lib/colors'
import type { CompanyArea } from '../../types/company'

/** Título da área com sua cor e marcação de exemplo, quando houver. */
export function AreaHeader({ area }: { area: CompanyArea }) {
  return (
    <div className="flex items-center gap-3.5">
      <span aria-hidden className="h-10 w-3 shrink-0 rounded-full" style={{ backgroundColor: brandHex[area.color] }} />
      <div className="min-w-0">
        {area.isExample && <p className="eyebrow mb-1 text-tangerine">Exemplo estrutural</p>}
        <h3 className="truncate font-display text-2xl font-semibold md:text-3xl">{area.name}</h3>
      </div>
    </div>
  )
}
