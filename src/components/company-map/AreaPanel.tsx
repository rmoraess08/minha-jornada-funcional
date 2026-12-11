import { MousePointerClick, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { AreaRelations } from '../../lib/company-graph'
import type { CompanyArea } from '../../types/company'
import { AreaDetails } from './AreaDetails'
import { AreaHeader } from './AreaHeader'
import { MapLegend } from './MapLegend'

interface AreaPanelProps {
  area: CompanyArea | null
  relations: AreaRelations | null
  totalAreas: number
  onSelectArea: (id: string) => void
  onClose: () => void
}

/** Painel lateral (telas grandes) com as informações da área selecionada. */
export function AreaPanel({ area, relations, totalAreas, onSelectArea, onClose }: AreaPanelProps) {
  return (
    <aside
      aria-label="Informações da área"
      className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[2rem] border border-paper/10 bg-forest-soft"
    >
      <AnimatePresence mode="wait" initial={false}>
        {area && relations ? (
          <motion.div
            key={area.id}
            className="flex min-h-0 flex-1 flex-col"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-paper/10 p-6">
              <AreaHeader area={area} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar painel (Esc)"
                title="Fechar (Esc)"
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="slide-scroll min-h-0 flex-1 overflow-y-auto p-6">
              <AreaDetails area={area} relations={relations} onSelectArea={onSelectArea} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            className="flex flex-1 flex-col justify-between p-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-lime text-forest">
                <MousePointerClick aria-hidden className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">Selecione uma área</h3>
              <p className="mt-2 text-paper/70">
                Clique em um dos {totalAreas} nós do mapa para ver finalidade, responsabilidades, clientes e conexões.
              </p>
            </div>
            <div className="border-t border-paper/10 pt-5">
              <p className="eyebrow mb-3 text-paper/55">Legenda</p>
              <MapLegend />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  )
}
