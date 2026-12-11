/**
 * Funções que transformam a lista de áreas em um grafo:
 * arestas para o mapa, relações de cada área e posições dos nós.
 */
import type { CompanyArea } from '../types/company'

export type EdgeKind = 'dependency' | 'relation'

export interface GraphEdge {
  id: string
  /** Em dependências: a área que depende. */
  from: string
  /** Em dependências: a área da qual se depende. */
  to: string
  kind: EdgeKind
}

export interface AreaRelations {
  /** Relações sem direção (nos dois sentidos), exceto pares que já têm dependência. */
  relatesTo: CompanyArea[]
  /** Áreas das quais esta depende. */
  dependsOn: CompanyArea[]
  /** Áreas que dependem desta (calculado). */
  dependents: CompanyArea[]
  /** Todos os ids conectados, para destacar no mapa. */
  connectedIds: Set<string>
}

export function indexAreas(areas: CompanyArea[]): Map<string, CompanyArea> {
  return new Map(areas.map((area) => [area.id, area]))
}

/** Avisa no console (só em desenvolvimento) quando um id citado não existe. */
function warnUnknown(owner: string, field: string, id: string) {
  if (import.meta.env.DEV) {
    console.warn(`[company-areas] A área "${owner}" cita em "${field}" o id "${id}", que não existe.`)
  }
}

export function buildEdges(areas: CompanyArea[]): GraphEdge[] {
  const byId = indexAreas(areas)
  const edges: GraphEdge[] = []
  const linked = new Set<string>()
  const pairKey = (a: string, b: string) => [a, b].sort().join('::')

  for (const area of areas) {
    for (const target of area.dependsOn) {
      if (!byId.has(target)) {
        warnUnknown(area.id, 'dependsOn', target)
        continue
      }
      edges.push({ id: `dep:${area.id}->${target}`, from: area.id, to: target, kind: 'dependency' })
      linked.add(pairKey(area.id, target))
    }
  }

  for (const area of areas) {
    for (const target of area.relatesTo) {
      if (!byId.has(target)) {
        warnUnknown(area.id, 'relatesTo', target)
        continue
      }
      const key = pairKey(area.id, target)
      if (linked.has(key) || target === area.id) continue
      edges.push({ id: `rel:${key}`, from: area.id, to: target, kind: 'relation' })
      linked.add(key)
    }
  }
  return edges
}

export function getRelations(areaId: string, areas: CompanyArea[]): AreaRelations {
  const byId = indexAreas(areas)
  const self = byId.get(areaId)
  const resolve = (ids: Iterable<string>) =>
    [...new Set(ids)].map((id) => byId.get(id)).filter((a): a is CompanyArea => a !== undefined && a.id !== areaId)

  const dependsOn = resolve(self?.dependsOn ?? [])
  const dependents = resolve(areas.filter((a) => a.dependsOn.includes(areaId)).map((a) => a.id))
  // Assim como no desenho do mapa, a dependência prevalece sobre a relação simples.
  const withDependency = new Set([...dependsOn, ...dependents].map((a) => a.id))
  const relatesTo = resolve([
    ...(self?.relatesTo ?? []),
    ...areas.filter((a) => a.relatesTo.includes(areaId)).map((a) => a.id),
  ]).filter((a) => !withDependency.has(a.id))

  const connectedIds = new Set([...relatesTo, ...dependsOn, ...dependents].map((a) => a.id))
  return { relatesTo, dependsOn, dependents, connectedIds }
}

/**
 * Posição de cada área em % (0–100) do quadro do mapa.
 * Áreas com `position` mantêm a posição cadastrada; as demais são
 * distribuídas em uma elipse ao redor do centro.
 */
export function layoutAreas(areas: CompanyArea[]): Map<string, { x: number; y: number }> {
  const positions = new Map<string, { x: number; y: number }>()
  const auto = areas.filter((a) => !a.position)

  for (const area of areas) {
    if (area.position) positions.set(area.id, area.position)
  }

  if (auto.length === 1) {
    positions.set(auto[0].id, { x: 50, y: 50 })
    return positions
  }

  auto.forEach((area, index) => {
    // Começa no topo (-90°) e segue no sentido horário.
    const angle = (index / auto.length) * Math.PI * 2 - Math.PI / 2
    positions.set(area.id, {
      x: 50 + Math.cos(angle) * 38,
      y: 50 + Math.sin(angle) * 36,
    })
  })
  return positions
}
