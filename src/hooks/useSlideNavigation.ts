import { useCallback, useEffect, useState } from 'react'
import type { Slide } from '../types/presentation'

/** Lê o id do slide a partir do hash da URL (ex.: "#/mapa" → "mapa"). */
function readHash(): string {
  return decodeURIComponent(window.location.hash.replace(/^#\/?/, ''))
}

interface NavState {
  index: number
  /** 1 = avançando, -1 = voltando. Define a direção da animação. */
  direction: 1 | -1
}

/**
 * Controla o slide atual e mantém o hash da URL sincronizado,
 * permitindo recarregar a página ou compartilhar o link de um slide.
 */
export function useSlideNavigation(slides: Slide[]) {
  const total = slides.length

  const findIndex = useCallback(
    (id: string) => Math.max(0, slides.findIndex((s) => s.id === id)),
    [slides],
  )

  const [state, setState] = useState<NavState>(() => ({ index: findIndex(readHash()), direction: 1 }))

  const goTo = useCallback(
    (target: number) => {
      setState((current) => {
        const index = Math.max(0, Math.min(total - 1, target))
        if (index === current.index) return current
        return { index, direction: index > current.index ? 1 : -1 }
      })
    },
    [total],
  )

  const goToId = useCallback((id: string) => goTo(findIndex(id)), [goTo, findIndex])

  const step = useCallback(
    (delta: 1 | -1) => {
      setState((current) => {
        const index = Math.max(0, Math.min(total - 1, current.index + delta))
        return index === current.index ? current : { index, direction: delta }
      })
    },
    [total],
  )
  const next = useCallback(() => step(1), [step])
  const prev = useCallback(() => step(-1), [step])

  // Atualiza a URL sem criar uma entrada no histórico a cada slide.
  useEffect(() => {
    const id = slides[state.index]?.id
    if (id && readHash() !== id) window.history.replaceState(null, '', `#/${id}`)
  }, [state.index, slides])

  // Permite navegar por links com hash (ex.: abrir "#/conexoes").
  useEffect(() => {
    const onHashChange = () => goTo(findIndex(readHash()))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [goTo, findIndex])

  return {
    index: state.index,
    direction: state.direction,
    slide: slides[state.index],
    total,
    isFirst: state.index === 0,
    isLast: state.index === total - 1,
    goTo,
    goToId,
    next,
    prev,
  }
}

export type SlideNavigation = ReturnType<typeof useSlideNavigation>
