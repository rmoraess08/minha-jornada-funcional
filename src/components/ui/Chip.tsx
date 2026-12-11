import type { ReactNode } from 'react'
import { brandHex } from '../../lib/colors'
import type { BrandColor } from '../../types/content'

interface ChipProps {
  children: ReactNode
  /** Cor do marcador à esquerda. */
  color?: BrandColor
  /** Quando informado, o chip vira um botão. */
  onClick?: () => void
  title?: string
}

/** Etiqueta compacta, opcionalmente clicável, com marcador de cor. */
export function Chip({ children, color, onClick, title }: ChipProps) {
  const content = (
    <>
      {color && <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: brandHex[color] }} />}
      <span className="truncate">{children}</span>
    </>
  )
  const classes =
    'inline-flex max-w-full items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 text-sm font-medium on-light:border-forest/15 on-light:bg-forest/5'

  if (!onClick) return <span className={classes}>{content}</span>
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`${classes} cursor-pointer transition-colors hover:border-paper/50 hover:bg-paper/10 on-light:hover:border-forest/40`}
    >
      {content}
    </button>
  )
}
