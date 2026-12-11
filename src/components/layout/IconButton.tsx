import type { ReactNode } from 'react'

interface IconButtonProps {
  /** Texto acessível e dica ao passar o mouse. */
  label: string
  onClick: () => void
  children: ReactNode
  disabled?: boolean
  className?: string
  /** Estilo preenchido (destaque), usado no botão "próximo". */
  filled?: boolean
}

/** Botão redondo só com ícone, adaptado a fundos claros e escuros. */
export function IconButton({ label, onClick, children, disabled, className = '', filled = false }: IconButtonProps) {
  const tone = filled
    ? 'bg-lime text-forest hover:bg-paper on-light:bg-forest on-light:text-lime on-light:hover:bg-forest-soft'
    : 'text-current hover:bg-paper/10 on-light:hover:bg-forest/8'
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid size-11 cursor-pointer place-items-center rounded-full transition-[background-color,opacity,transform] duration-200 active:scale-95 disabled:cursor-default disabled:opacity-30 [&>svg]:pointer-events-none ${tone} ${className}`}
    >
      {children}
    </button>
  )
}
