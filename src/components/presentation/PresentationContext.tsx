import { createContext, useContext } from 'react'
import type { SlideNavigation } from '../../hooks/useSlideNavigation'
import type { Slide } from '../../types/presentation'

interface PresentationContextValue {
  slides: Slide[]
  nav: SlideNavigation
}

export const PresentationContext = createContext<PresentationContextValue | null>(null)

/** Acesso à navegação a partir de qualquer slide (ex.: botões "ir para"). */
export function usePresentation(): PresentationContextValue {
  const context = useContext(PresentationContext)
  if (!context) throw new Error('usePresentation deve ser usado dentro de <PresentationContext.Provider>.')
  return context
}
