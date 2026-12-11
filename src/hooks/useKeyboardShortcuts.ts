import { useEffect, useRef } from 'react'

export interface ShortcutHandlers {
  next: () => void
  prev: () => void
  first: () => void
  last: () => void
  toggleFullscreen: () => void
  togglePresentationMode: () => void
  toggleHelp: () => void
}

/** Elementos em que as teclas devem funcionar normalmente (digitação, listas). */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

/**
 * Atalhos de teclado da apresentação.
 * → / PageDown / Espaço: próximo · ← / PageUp: anterior · Home/End: início/fim
 * F: tela cheia · P: modo apresentação · ?: ajuda
 *
 * `enabled = false` desativa os atalhos (ex.: enquanto um menu ou modal está aberto).
 */
export function useKeyboardShortcuts(handlers: ShortcutHandlers, enabled = true) {
  // Ref evita registrar o listener novamente a cada renderização.
  const ref = useRef(handlers)
  ref.current = handlers

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (isTypingTarget(event.target)) return
      // Com um modal aberto, as teclas pertencem ao modal.
      if (document.querySelector('dialog[open]')) return
      const h = ref.current

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          h.next()
          break
        case ' ':
          // Espaço sobre um botão deve acioná-lo, não avançar o slide.
          if (event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement) return
          h.next()
          break
        case 'ArrowLeft':
        case 'PageUp':
          h.prev()
          break
        case 'Home':
          h.first()
          break
        case 'End':
          h.last()
          break
        case 'f':
        case 'F':
          h.toggleFullscreen()
          break
        case 'p':
        case 'P':
          h.togglePresentationMode()
          break
        case '?':
          h.toggleHelp()
          break
        default:
          return
      }
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enabled])
}
