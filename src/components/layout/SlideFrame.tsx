import type { ReactNode } from 'react'
import type { SlideTheme } from '../../types/presentation'

interface SlideFrameProps {
  theme: SlideTheme
  children: ReactNode
  /** Elementos decorativos posicionados atrás do conteúdo. */
  background?: ReactNode
  /** Classes extras para o contêiner do conteúdo. */
  className?: string
  /** Rótulo acessível do slide. */
  label: string
}

/**
 * Moldura comum de todos os slides: fundo conforme o tema, área rolável
 * (para telas pequenas) e espaço reservado para a barra superior e os controles.
 */
export function SlideFrame({ theme, children, background, className = '', label }: SlideFrameProps) {
  return (
    <section
      data-theme={theme}
      aria-label={label}
      className="slide-scroll absolute inset-0 overflow-x-hidden overflow-y-auto bg-forest text-paper on-light:bg-paper on-light:text-forest"
    >
      {background && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {background}
        </div>
      )}
      <div
        className={`relative mx-auto flex min-h-full w-full max-w-[1440px] flex-col px-5 pt-24 pb-28 sm:px-8 md:px-12 lg:px-16 ${className}`}
      >
        {children}
      </div>
    </section>
  )
}
