import { indexAreas } from '../../lib/company-graph'
import type { BrandColor } from '../../types/content'
import type { CompanyArea } from '../../types/company'
import type { FlowStep, FlowStepRole } from '../../types/connections'

export const roleLabel: Record<FlowStepRole, string> = {
  origem: 'Origem',
  intermediaria: 'Intermediária',
  destino: 'Destino',
}

export interface ResolvedStep {
  step: FlowStep
  name: string
  color: BrandColor | null
  /** true quando `areaId` aponta para uma área que não existe. */
  missing: boolean
}

/** Associa cada etapa do fluxo à área cadastrada (nome e cor). */
export function resolveSteps(steps: FlowStep[], areas: CompanyArea[]): ResolvedStep[] {
  const byId = indexAreas(areas)
  return steps.map((step) => {
    if (step.areaId) {
      const area = byId.get(step.areaId)
      if (area) return { step, name: area.name, color: area.color, missing: false }
      return { step, name: step.label ?? step.areaId, color: null, missing: true }
    }
    return { step, name: step.label ?? 'Etapa sem nome', color: null, missing: false }
  })
}
