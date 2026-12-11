import { motion } from 'motion/react'
import type { SlideTheme } from '../../types/presentation'

/** Barra fina no topo indicando o progresso da apresentação. */
export function ProgressBar({ value, theme }: { value: number; theme: SlideTheme }) {
  return (
    <div
      data-theme={theme}
      role="progressbar"
      aria-label="Progresso da apresentação"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="absolute inset-x-0 top-0 z-40 h-1 bg-paper/10 on-light:bg-forest/10"
    >
      <motion.div
        className="h-full origin-left bg-lime on-light:bg-forest"
        initial={false}
        animate={{ scaleX: value }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
