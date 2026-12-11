/**
 * Monta a URL de um arquivo da pasta public/ respeitando o subcaminho do
 * GitHub Pages (import.meta.env.BASE_URL).
 */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${encodeURI(clean)}`
}

/** Logotipos da Funcional, escolhidos conforme o fundo. */
export const brandLogos = {
  /** Logo amarelo: para fundos verde-escuros. */
  onDark: 'assets/brand/AF-Funcional-LogoPref-RGB_PreferencialPositivaAmarelo.png',
  /** Logo verde: para fundos claros. */
  onLight: 'assets/brand/AF-Funcional-LogoPref-RGB_PreferencialPositivaVerde.png',
  /** Logo amarelo com assinatura "conexões que cuidam" (abertura). */
  taglineOnDark: 'assets/brand/AF-Funcional-LogoTagline-RGB_TaglineHorzPositivaAmarelo.png',
  /** Logo verde com assinatura (fundos claros). */
  taglineOnLight: 'assets/brand/AF-Funcional-LogoTagline-RGB_TaglineHorzPositivaVerde.png',
} as const
