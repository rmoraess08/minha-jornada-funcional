import type { EditableText } from './content'

/** Papel de uma etapa dentro de um fluxo de trabalho. */
export type FlowStepRole = 'origem' | 'intermediaria' | 'destino'

/** Uma etapa de um fluxo. Informe `areaId` (área cadastrada) OU `label` (texto livre). */
export interface FlowStep {
  /** Id de uma área de src/data/company-areas.ts. */
  areaId?: string
  /** Nome livre, usado quando a etapa não é uma área cadastrada. */
  label?: string
  role: FlowStepRole
  /** O que acontece nesta etapa. */
  description: EditableText
}

/** Um fluxo de trabalho entre áreas: origem → intermediárias → destino → resultado. */
export interface WorkFlow {
  id: string
  title: string
  description: EditableText
  steps: FlowStep[]
  /** Áreas das quais o fluxo depende, além das etapas (ids). */
  dependencies: string[]
  /** Resultado final percebido pelo cliente. */
  customerOutcome: EditableText
  /** Marca o fluxo como exemplo estrutural (não real). */
  isExample?: boolean
}
