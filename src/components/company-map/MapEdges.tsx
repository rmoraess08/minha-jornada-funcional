import { motion } from 'motion/react'
import type { GraphEdge } from '../../lib/company-graph'

type Point = { x: number; y: number }

interface MapEdgesProps {
  edges: GraphEdge[]
  /** Posição em pixels de cada área. */
  points: Map<string, Point>
  width: number
  height: number
  /** Área em foco (selecionada ou sob o mouse). */
  activeId: string | null
}

/** Curva levemente arqueada entre dois pontos (bezier quadrática). */
function curve(a: Point, b: Point) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const bend = 0.12
  const c = { x: mx - dy * bend, y: my + dx * bend }
  // Ponto e direção em t = 0.5, onde a seta de dependência é desenhada.
  const t = 0.5
  const point = {
    x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x,
    y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y,
  }
  const tangent = { x: 2 * (1 - t) * (c.x - a.x) + 2 * t * (b.x - c.x), y: 2 * (1 - t) * (c.y - a.y) + 2 * t * (b.y - c.y) }
  const angle = (Math.atan2(tangent.y, tangent.x) * 180) / Math.PI
  return { d: `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`, mid: point, angle }
}

/**
 * Linhas de conexão do mapa.
 * - Linha contínua com seta: dependência (a seta aponta para a área da qual se depende).
 * - Linha tracejada: relacionamento.
 */
export function MapEdges({ edges, points, width, height, activeId }: MapEdgesProps) {
  if (!width || !height) return null

  return (
    <svg aria-hidden className="absolute inset-0" width={width} height={height}>
      {edges.map((edge, i) => {
        const a = points.get(edge.from)
        const b = points.get(edge.to)
        if (!a || !b) return null
        const { d, mid, angle } = curve(a, b)
        const touchesActive = activeId !== null && (edge.from === activeId || edge.to === activeId)
        const opacity = activeId === null ? 0.4 : touchesActive ? 1 : 0.08
        const stroke = touchesActive ? 'var(--color-lime)' : 'var(--color-paper)'

        return (
          <motion.g
            key={edge.id}
            initial={{ opacity: 0 }}
            animate={{ opacity }}
            transition={{ duration: 0.35, delay: activeId === null ? 0.4 + i * 0.03 : 0 }}
          >
            <path
              d={d}
              fill="none"
              stroke={stroke}
              strokeWidth={touchesActive ? 2.25 : 1.5}
              strokeDasharray={edge.kind === 'relation' ? '6 7' : undefined}
              strokeLinecap="round"
            />
            {edge.kind === 'dependency' && (
              <path
                d="M -7 -6 L 5 0 L -7 6 Z"
                fill={stroke}
                transform={`translate(${mid.x} ${mid.y}) rotate(${angle})`}
              />
            )}
          </motion.g>
        )
      })}
    </svg>
  )
}
