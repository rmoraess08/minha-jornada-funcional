import { motion } from 'motion/react'
import { brandHex } from '../../lib/colors'
import type { CompanyArea } from '../../types/company'

export type NodeState = 'idle' | 'selected' | 'connected' | 'dimmed'

interface MapNodeProps {
  area: CompanyArea
  /** Centro do nó, em pixels. */
  x: number
  y: number
  state: NodeState
  index: number
  onSelect: () => void
  onHover: (hovering: boolean) => void
}

const spring = { type: 'spring', stiffness: 160, damping: 24 } as const

/**
 * Nó do mapa: uma área clicável.
 * O contêiner externo é movido até (x, y); o botão interno é centralizado
 * nesse ponto com translate de -50%.
 */
export function MapNode({ area, x, y, state, index, onSelect, onHover }: MapNodeProps) {
  const selected = state === 'selected'

  return (
    <motion.div className="absolute top-0 left-0" initial={{ x, y }} animate={{ x, y }} transition={spring}>
      <div className="absolute -translate-x-1/2 -translate-y-1/2">
        <motion.button
          type="button"
          onClick={onSelect}
          onPointerEnter={() => onHover(true)}
          onPointerLeave={() => onHover(false)}
          onFocus={() => onHover(true)}
          onBlur={() => onHover(false)}
          aria-pressed={selected}
          aria-label={`${area.name}${area.isExample ? ' (exemplo)' : ''}`}
          className={`block cursor-pointer rounded-full px-4 py-2.5 font-display text-sm font-semibold whitespace-nowrap text-forest shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7)] ring-offset-[3px] ring-offset-forest-soft md:px-5 md:py-3 md:text-base ${
            selected ? 'ring-[3px] ring-paper' : ''
          }`}
          style={{ backgroundColor: brandHex[area.color] }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: state === 'dimmed' ? 0.28 : 1, scale: selected ? 1.1 : 1 }}
          whileHover={{ scale: selected ? 1.1 : 1.05 }}
          transition={{
            opacity: { duration: 0.3 },
            scale: { type: 'spring', stiffness: 320, damping: 24, delay: state === 'idle' ? 0.1 + index * 0.05 : 0 },
          }}
        >
          {area.name}
        </motion.button>
      </div>
    </motion.div>
  )
}
