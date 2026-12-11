import { ChevronRight } from 'lucide-react'
import { brandHex } from '../../lib/colors'
import type { CompanyArea } from '../../types/company'

interface AreaListProps {
  areas: CompanyArea[]
  connectionCount: (id: string) => number
  onSelect: (id: string) => void
}

/** Lista de áreas usada em telas pequenas, no lugar do mapa. */
export function AreaList({ areas, connectionCount, onSelect }: AreaListProps) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {areas.map((area) => {
        const count = connectionCount(area.id)
        return (
          <li key={area.id}>
            <button
              type="button"
              onClick={() => onSelect(area.id)}
              className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-paper/10 bg-forest-soft p-4 text-left transition-colors hover:border-paper/30"
            >
              <span aria-hidden className="h-9 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: brandHex[area.color] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-lg font-semibold">{area.name}</span>
                <span className="text-sm text-paper/60">
                  {count === 0 ? 'Sem conexões cadastradas' : `${count} ${count === 1 ? 'conexão' : 'conexões'}`}
                  {area.isExample && ' · exemplo'}
                </span>
              </span>
              <ChevronRight aria-hidden className="size-5 text-paper/50" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
