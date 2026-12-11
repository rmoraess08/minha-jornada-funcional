/**
 * Atividade 02 — Mapa da empresa.
 *
 * ⚠️ AS ÁREAS ABAIXO SÃO EXEMPLOS ESTRUTURAIS (isExample: true).
 * Elas existem só para demonstrar o funcionamento do mapa e NÃO representam
 * departamentos reais da Funcional. Substitua-as pelas áreas reais.
 * Enquanto houver áreas de exemplo, o mapa exibe um aviso.
 *
 * COMO CADASTRAR UMA ÁREA
 * 1. Copie um dos objetos e altere `id` (único, sem espaços) e `name`.
 * 2. Escolha `color`: 'lime' | 'sand' | 'lilac' | 'sky' | 'mint' | 'plum' | 'tangerine'.
 * 3. Preencha os textos. `null` ou lista vazia [] = "ainda não cadastrado".
 * 4. Em `relatesTo` e `dependsOn`, use os `id` das outras áreas.
 *    "Quais áreas dependem dela" é calculado automaticamente.
 * 5. Remova `isExample: true`.
 * 6. (Opcional) `position: { x: 0–100, y: 0–100 }` fixa o nó no mapa.
 *
 * Se a lista ficar vazia, o mapa mostra um estado vazio com instruções.
 */
import type { CompanyArea } from '../types/company'

/** Modelo de área sem informações, usado pelos exemplos. */
const emptyInfo = {
  purpose: null,
  responsibilities: [],
  internalClients: [],
  externalClients: [],
  businessContribution: null,
  customerContribution: null,
} satisfies Partial<CompanyArea>

export const companyAreas: CompanyArea[] = [
  {
    id: 'area-a',
    name: 'Área A',
    color: 'lime',
    ...emptyInfo,
    relatesTo: ['area-f'],
    dependsOn: [],
    isExample: true,
  },
  {
    id: 'area-b',
    name: 'Área B',
    color: 'lilac',
    ...emptyInfo,
    relatesTo: [],
    dependsOn: ['area-a'],
    isExample: true,
  },
  {
    id: 'area-c',
    name: 'Área C',
    color: 'sky',
    ...emptyInfo,
    relatesTo: ['area-d'],
    dependsOn: ['area-b'],
    isExample: true,
  },
  {
    id: 'area-d',
    name: 'Área D',
    color: 'mint',
    ...emptyInfo,
    relatesTo: [],
    dependsOn: ['area-a'],
    isExample: true,
  },
  {
    id: 'area-e',
    name: 'Área E',
    color: 'tangerine',
    ...emptyInfo,
    relatesTo: ['area-f'],
    dependsOn: ['area-c'],
    isExample: true,
  },
  {
    id: 'area-f',
    name: 'Área F',
    color: 'plum',
    ...emptyInfo,
    relatesTo: [],
    dependsOn: ['area-d'],
    isExample: true,
  },
]
