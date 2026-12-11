import { useMemo, useState } from 'react'
import { useElementSize } from '../../hooks/useElementSize'
import { buildEdges, layoutAreas } from '../../lib/company-graph'
import type { CompanyArea } from '../../types/company'
import { MapEdges } from './MapEdges'
import { MapNode, type NodeState } from './MapNode'

interface MapCanvasProps {
  areas: CompanyArea[]
  selectedId: string | null
  /** Ids conectados à área em foco. */
  connectedTo: (id: string) => Set<string>
  onSelect: (id: string | null) => void
}

/** Margem interna para os nós não encostarem nas bordas do quadro. */
const INSET = { x: 90, y: 40 }

/** Quadro do mapa: nós (HTML acessível) sobre as linhas (SVG). */
export function MapCanvas({ areas, selectedId, connectedTo, onSelect }: MapCanvasProps) {
  const { ref, width, height } = useElementSize<HTMLDivElement>()
  const [hoverId, setHoverId] = useState<string | null>(null)

  const edges = useMemo(() => buildEdges(areas), [areas])
  const layout = useMemo(() => layoutAreas(areas), [areas])

  // Converte as posições em % para pixels, respeitando a margem interna.
  const points = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>()
    layout.forEach((p, id) => {
      map.set(id, {
        x: INSET.x + (p.x / 100) * Math.max(0, width - INSET.x * 2),
        y: INSET.y + (p.y / 100) * Math.max(0, height - INSET.y * 2),
      })
    })
    return map
  }, [layout, width, height])

  // O foco visual segue o mouse; sem mouse sobre um nó, segue a seleção.
  const activeId = hoverId ?? selectedId
  const activeConnections = activeId ? connectedTo(activeId) : null

  const stateOf = (id: string): NodeState => {
    if (!activeId) return 'idle'
    if (id === selectedId || id === activeId) return 'selected'
    return activeConnections?.has(id) ? 'connected' : 'dimmed'
  }

  return (
    <div
      ref={ref}
      className="relative h-full min-h-[400px] w-full overflow-hidden rounded-[2rem] border border-paper/10 bg-forest-soft/60"
      onClick={(event) => {
        // Clicar no fundo do quadro limpa a seleção.
        if (event.target === event.currentTarget) onSelect(null)
      }}
    >
      {/* Anéis decorativos de fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="aspect-[1.4] w-[72%] rounded-[50%] border border-paper/6" />
        <div className="absolute aspect-[1.4] w-[44%] rounded-[50%] border border-paper/6" />
      </div>

      <MapEdges edges={edges} points={points} width={width} height={height} activeId={activeId} />

      {width > 0 &&
        areas.map((area, index) => {
          const p = points.get(area.id)
          if (!p) return null
          return (
            <MapNode
              key={area.id}
              area={area}
              x={p.x}
              y={p.y}
              index={index}
              state={stateOf(area.id)}
              onSelect={() => onSelect(area.id === selectedId ? null : area.id)}
              onHover={(hovering) => setHoverId(hovering ? area.id : null)}
            />
          )
        })}
    </div>
  )
}
