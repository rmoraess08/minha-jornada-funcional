import { assetUrl, brandLogos } from '../../lib/assets'
import type { SlideTheme } from '../../types/presentation'

interface BrandLogoProps {
  /** Fundo sobre o qual o logo aparece: define a versão (amarela ou verde). */
  theme: SlideTheme
  /** Versão com a assinatura "conexões que cuidam". */
  withTagline?: boolean
  className?: string
}

/** Logotipo oficial da Funcional, escolhido conforme o contraste do fundo. */
export function BrandLogo({ theme, withTagline = false, className = '' }: BrandLogoProps) {
  const src = withTagline
    ? theme === 'dark'
      ? brandLogos.taglineOnDark
      : brandLogos.taglineOnLight
    : theme === 'dark'
      ? brandLogos.onDark
      : brandLogos.onLight

  return (
    <img
      src={assetUrl(src)}
      alt={withTagline ? 'Funcional — conexões que cuidam' : 'Funcional'}
      className={`h-auto select-none ${className}`}
      draggable={false}
      decoding="async"
    />
  )
}
