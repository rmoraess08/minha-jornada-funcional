/**
 * Seção 04 — Conexões entre as áreas (fluxos de trabalho).
 *
 * ⚠️ O FLUXO ABAIXO É UM EXEMPLO ESTRUTURAL (isExample: true) e não descreve
 * um processo real da Funcional. Substitua-o pelos fluxos reais.
 *
 * COMO CADASTRAR UM FLUXO
 * - `steps`: etapas em ordem. Cada etapa tem `role`
 *   ('origem' | 'intermediaria' | 'destino') e `areaId` (id de uma área de
 *   company-areas.ts) ou `label` (nome livre).
 * - `dependencies`: ids de áreas das quais o fluxo depende, além das etapas.
 * - `customerOutcome`: o resultado percebido pelo cliente.
 *
 * Se a lista ficar vazia, a seção mostra um estado vazio com instruções.
 */
import type { WorkFlow } from '../types/connections'

export const workFlows: WorkFlow[] = [
  {
    id: 'fluxo-exemplo',
    title: 'Fluxo de exemplo',
    description: null,
    steps: [
      { areaId: 'area-a', role: 'origem', description: null },
      { areaId: 'area-b', role: 'intermediaria', description: null },
      { areaId: 'area-c', role: 'destino', description: null },
    ],
    dependencies: ['area-d'],
    customerOutcome: null,
    isExample: true,
  },
]
