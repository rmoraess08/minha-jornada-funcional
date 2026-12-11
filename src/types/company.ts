import type { BrandColor, EditableText } from './content'

/**
 * Uma área (departamento) da Funcional.
 *
 * Os relacionamentos são feitos pelo `id` das outras áreas.
 * "Quais áreas dependem dela" NÃO precisa ser cadastrado: é calculado
 * automaticamente a partir do campo `dependsOn` das demais áreas.
 */
export interface CompanyArea {
  /** Identificador único, sem espaços (ex.: "tecnologia"). */
  id: string
  /** Nome exibido no mapa e no painel. */
  name: string
  /** Cor do nó no mapa. */
  color: BrandColor

  /** Finalidade da área: por que ela existe. */
  purpose: EditableText
  /** Principais responsabilidades. Lista vazia = ainda não cadastrado. */
  responsibilities: string[]
  /** Clientes internos (áreas ou equipes atendidas). Lista vazia = ainda não cadastrado. */
  internalClients: string[]
  /**
   * Clientes externos.
   * - lista com itens: clientes externos atendidos;
   * - lista vazia: ainda não cadastrado;
   * - 'nao-se-aplica': a área não atende clientes externos.
   */
  externalClients: string[] | 'nao-se-aplica'

  /** Áreas com as quais se relaciona (ids). Relação sem direção. */
  relatesTo: string[]
  /** Áreas das quais esta área depende (ids). Relação com direção. */
  dependsOn: string[]

  /** Contribuição para o negócio. */
  businessContribution: EditableText
  /** Contribuição para a experiência do cliente. */
  customerContribution: EditableText

  /**
   * Posição manual no mapa (0 a 100, em % da largura/altura).
   * Opcional: sem posição, a área é distribuída automaticamente em círculo.
   */
  position?: { x: number; y: number }

  /** Marca a área como dado de exemplo (estrutural, não real). */
  isExample?: boolean
}
