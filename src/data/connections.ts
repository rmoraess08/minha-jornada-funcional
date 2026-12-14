/**
 * Seção 04 — Conexões entre as áreas (fluxos de trabalho).
 *
 * COMO CADASTRAR UM FLUXO
 * - `steps`: etapas em ordem. Cada etapa tem `role`
 *   ('origem' | 'intermediaria' | 'destino') e `areaId` (id de uma área de
 *   company-areas.ts) ou `label` (nome livre).
 * - `dependencies`: ids de áreas das quais o fluxo depende, além das etapas.
 * - `customerOutcome`: o resultado percebido pelo cliente.
 */
import type { WorkFlow } from '../types/connections'

export const workFlows: WorkFlow[] = [
  {
    id: 'programa-industria',
    title: 'Programa para a indústria (PBM)',
    description: 'Como um programa de desconto em medicamentos sai do contrato e chega ao paciente.',
    steps: [
      {
        areaId: 'comercial',
        role: 'origem',
        description: 'Negocia o programa com a indústria farmacêutica.',
      },
      {
        areaId: 'pharma-trade',
        role: 'intermediaria',
        description: 'Define a estratégia e as regras do programa com a indústria.',
      },
      {
        areaId: 'produtos',
        role: 'intermediaria',
        description: 'Transforma as regras em requisitos e prioriza as entregas.',
      },
      {
        areaId: 'tecnologia',
        role: 'intermediaria',
        description: 'Desenvolve e configura o programa nas plataformas.',
      },
      {
        areaId: 'operacoes',
        role: 'destino',
        description: 'Opera o programa: credencia farmácias e atende clientes e pacientes.',
      },
    ],
    dependencies: [],
    customerOutcome:
      'O paciente compra o medicamento com desconto em uma farmácia credenciada e tem mais facilidade para seguir o tratamento.',
  },
  {
    id: 'beneficio-farmacia',
    title: 'Benefício Farmácia para empresas',
    description: 'Como uma empresa passa a oferecer o Benefício Farmácia aos colaboradores.',
    steps: [
      {
        areaId: 'comercial',
        role: 'origem',
        description: 'Apresenta o Benefício Farmácia e fecha o contrato com a empresa.',
      },
      {
        areaId: 'varejo-distribuidoras',
        role: 'intermediaria',
        description: 'Conduz o negócio corporativo e o relacionamento com a rede de farmácias.',
      },
      {
        areaId: 'operacoes',
        role: 'intermediaria',
        description: 'Implanta o benefício para a empresa e cuida do atendimento.',
      },
      {
        label: 'Farmácias da rede',
        role: 'destino',
        description: 'Recebem a compra do colaborador no balcão.',
      },
    ],
    dependencies: ['produtos', 'tecnologia'],
    customerOutcome:
      'O colaborador compra o medicamento na farmácia e paga com desconto em folha, com subsídio da empresa.',
  },
]