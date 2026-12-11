import { useCallback, useEffect, useState } from 'react'

/** Tela cheia usando a API Fullscreen do navegador. */
export function useFullscreen() {
  const isSupported = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled)
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement))

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggle = useCallback(async () => {
    if (!isSupported) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // O navegador pode recusar (ex.: sem gesto do usuário). Não há o que fazer.
    }
  }, [isSupported])

  return { isSupported, isFullscreen, toggle }
}
