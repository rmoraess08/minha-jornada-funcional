import { ArrowLeft, ArrowRight, MonitorOff } from 'lucide-react'
import { motion } from 'motion/react'
import type { SectionMeta, SlideTheme } from '../../types/presentation'
import { IconButton } from './IconButton'

interface ControlsBarProps {
  theme: SlideTheme
  section: SectionMeta
  slideTitle: string
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
  isFirst: boolean
  isLast: boolean
  /** No modo apresentação, os controles somem quando o mouse fica parado. */
  hidden: boolean
  presentationMode: boolean
  onExitPresentationMode: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Controles inferiores: posição atual, contador e botões anterior/próximo. */
export function ControlsBar(props: ControlsBarProps) {
  const { theme, section, slideTitle, index, total, hidden } = props

  return (
    <motion.div
      data-theme={theme}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 16 : 0 }}
      transition={{ duration: 0.3 }}
      className={`absolute inset-x-0 bottom-0 z-30 text-paper on-light:text-forest ${hidden ? 'pointer-events-none' : ''}`}
    >
      {/* Fundo sólido com transição suave: evita conflito com conteúdo rolado por baixo. */}
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest from-55% to-transparent on-light:from-paper" />
      <div className="relative mx-auto flex h-24 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12 lg:px-16">
        <p className="min-w-0 truncate text-sm" aria-live="polite">
          <span className="font-semibold tabular-nums opacity-60">{section.number}</span>
          <span className="mx-2 opacity-30">/</span>
          <span className="font-medium">{section.label}</span>
          {slideTitle !== section.label && (
            <span className="hidden opacity-60 sm:inline">
              <span className="mx-2 opacity-50">·</span>
              {slideTitle}
            </span>
          )}
        </p>

        <div className="flex shrink-0 items-center gap-2 rounded-full border border-paper/10 bg-forest/50 p-1 backdrop-blur-md on-light:border-forest/10 on-light:bg-paper/70">
          {props.presentationMode && (
            <IconButton label="Sair do modo apresentação (P)" onClick={props.onExitPresentationMode}>
              <MonitorOff className="size-[18px]" />
            </IconButton>
          )}
          <span className="px-2 text-sm font-medium tabular-nums opacity-70">
            {pad(index + 1)} <span className="opacity-50">/ {pad(total)}</span>
          </span>
          <IconButton label="Slide anterior (←)" onClick={props.onPrev} disabled={props.isFirst}>
            <ArrowLeft className="size-[18px]" />
          </IconButton>
          <IconButton label="Próximo slide (→)" onClick={props.onNext} disabled={props.isLast} filled>
            <ArrowRight className="size-[18px]" />
          </IconButton>
        </div>
      </div>
    </motion.div>
  )
}
