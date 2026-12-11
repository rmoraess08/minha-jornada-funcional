import { motion } from 'motion/react'
import { brandHex } from '../../lib/colors'
import type { BrandColor } from '../../types/content'

/**
 * Elementos gráficos abstratos inspirados nas barras arredondadas e
 * escalonadas do símbolo da Funcional. Puramente decorativos (aria-hidden).
 */

interface Bar {
  /** Posição e tamanho no sistema de coordenadas do SVG. */
  x: number
  y: number
  w: number
  color: BrandColor
  /** Apenas contorno, sem preenchimento. */
  outline?: boolean
}

const BAR_HEIGHT = 56

const compositions: Record<'stair' | 'ribbon', { viewBox: string; bars: Bar[] }> = {
  // Escada de barras: usada na abertura e no encerramento.
  stair: {
    viewBox: '0 0 520 520',
    bars: [
      { x: 170, y: 40, w: 300, color: 'lime' },
      { x: 60, y: 112, w: 230, color: 'lilac' },
      { x: 220, y: 184, w: 250, color: 'mint', outline: true },
      { x: 110, y: 256, w: 200, color: 'sky' },
      { x: 20, y: 328, w: 170, color: 'tangerine' },
      { x: 250, y: 328, w: 120, color: 'plum' },
      { x: 120, y: 400, w: 280, color: 'sand', outline: true },
    ],
  },
  // Faixa horizontal: encerramento.
  ribbon: {
    viewBox: '0 0 1200 80',
    bars: [
      { x: 0, y: 12, w: 260, color: 'lilac' },
      { x: 290, y: 12, w: 140, color: 'mint' },
      { x: 460, y: 12, w: 320, color: 'lime', outline: true },
      { x: 810, y: 12, w: 180, color: 'tangerine' },
      { x: 1020, y: 12, w: 180, color: 'sky' },
    ],
  },
}

interface BrandShapesProps {
  variant: keyof typeof compositions
  className?: string
  /** Atraso inicial da animação de entrada, em segundos. */
  delay?: number
}

export function BrandShapes({ variant, className = '', delay = 0 }: BrandShapesProps) {
  const { viewBox, bars } = compositions[variant]

  return (
    <svg aria-hidden viewBox={viewBox} className={`pointer-events-none ${className}`} fill="none">
      {bars.map((bar, i) => {
        const hex = brandHex[bar.color]
        return (
          <motion.rect
            key={i}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={BAR_HEIGHT}
            rx={BAR_HEIGHT / 2}
            fill={bar.outline ? 'none' : hex}
            stroke={bar.outline ? hex : 'none'}
            strokeWidth={bar.outline ? 2 : 0}
            initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          />
        )
      })}
    </svg>
  )
}
