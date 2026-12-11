/** Legenda dos tipos de linha do mapa. */
export function MapLegend() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/70" aria-label="Legenda">
      <li className="flex items-center gap-2.5">
        <svg aria-hidden width="40" height="12" viewBox="0 0 40 12">
          <line x1="2" y1="6" x2="38" y2="6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M 16 1.5 L 25 6 L 16 10.5 Z" fill="currentColor" />
        </svg>
        Depende de
      </li>
      <li className="flex items-center gap-2.5">
        <svg aria-hidden width="40" height="12" viewBox="0 0 40 12">
          <line x1="2" y1="6" x2="38" y2="6" stroke="currentColor" strokeWidth="1.75" strokeDasharray="5 5" strokeLinecap="round" />
        </svg>
        Relaciona-se com
      </li>
    </ul>
  )
}
