/**
 * Atividade 02 — Mapa da empresa.
 *
 * Seis diretorias da Funcional que formam a cadeia de entrega das soluções:
 * Comercial → unidades de negócio (Pharma e Trade, Varejo e Distribuidoras)
 * → Produtos → Tecnologia → Operações.
 *
 * As ligações seguem a estrutura do organograma: Produtos (tribos Pharma,
 * V&D e BF), Tecnologia (times de desenvolvimento Pharma, Varejo e
 * Distribuição e Benefício Farmácia) e Operações (Operação Pharma, BF e
 * Fidelize/Trade) atendem às duas unidades de negócio.
 *
 * COMO EDITAR
 * - `null` ou lista vazia [] = "ainda não cadastrado".
 * - `relatesTo`: relação sem direção. `dependsOn`: áreas das quais esta depende.
 *   "Quais áreas dependem dela" é calculado automaticamente.
 * - `position`: posição no mapa, de 0 a 100 (x = horizontal, y = vertical).
 */
import type { CompanyArea } from '../types/company'

export const companyAreas: CompanyArea[] = [
  {
    id: 'comercial',
    name: 'Comercial',
    color: 'lime',
    purpose:
      'Levar as soluções da Funcional a novos clientes e ampliar os negócios com quem já é cliente.',
    responsibilities: [
      'Prospectar e negociar novos contratos',
      'Cuidar de contas estratégicas',
      'Equipes comerciais dedicadas a Pharma, Benefício Farmácia e Sandbox',
      'Suporte de vendas',
    ],
    internalClients: ['Pharma e Trade', 'Varejo e Distribuidoras'],
    externalClients: ['Indústria farmacêutica', 'Empresas e RHs'],
    relatesTo: ['pharma-trade', 'varejo-distribuidoras'],
    dependsOn: [],
    businessContribution: 'Gera novos contratos e receita para a empresa.',
    customerContribution:
      'É o primeiro contato do cliente com a Funcional: entende a necessidade e apresenta a solução certa.',
    position: { x: 9, y: 50 },
  },
  {
    id: 'pharma-trade',
    name: 'Pharma e Trade',
    color: 'lilac',
    purpose: 'Cuidar do negócio da Funcional com a indústria farmacêutica.',
    responsibilities: [
      'Programas para a indústria: PBM, PSP e PSD',
      'Soluções de pedidos e trade marketing: Fidelize Transfer Order e iPDV',
      'Informações gerenciais para acompanhar os resultados',
      'Gestão de projetos (PMO)',
    ],
    internalClients: ['Produtos', 'Operações'],
    externalClients: ['Indústria farmacêutica', 'Pacientes'],
    relatesTo: [],
    dependsOn: ['produtos', 'operacoes'],
    businessContribution: 'Responde pelas soluções para a indústria, um dos pilares do ecossistema da Funcional.',
    customerContribution:
      'Ajuda o paciente a ter acesso ao medicamento e ao tratamento, com desconto e suporte.',
    position: { x: 32, y: 20 },
  },
  {
    id: 'varejo-distribuidoras',
    name: 'Varejo e Distribuidoras',
    color: 'tangerine',
    purpose:
      'Cuidar do relacionamento com farmácias e distribuidoras e dos negócios corporativos, como o Benefício Farmácia.',
    responsibilities: [
      'Gestão comercial de farmácias e distribuidoras',
      'Negócios corporativos: Benefício Farmácia',
      'Soluções para o varejo: Portal Funcional Mais e Convênio Farmácia',
      'Informações gerenciais e BI',
    ],
    internalClients: ['Produtos', 'Operações'],
    externalClients: ['Farmácias e distribuidoras', 'Empresas e RHs', 'Colaboradores das empresas clientes'],
    relatesTo: [],
    dependsOn: ['produtos', 'operacoes'],
    businessContribution: 'Mantém a rede de farmácias e os contratos com empresas que sustentam o Benefício Farmácia.',
    customerContribution:
      'Facilita a compra de medicamentos no balcão da farmácia, com desconto e pagamento em folha.',
    position: { x: 32, y: 80 },
  },
  {
    id: 'produtos',
    name: 'Produtos',
    color: 'sky',
    purpose: 'Definir o que cada solução deve fazer e priorizar como ela evolui.',
    responsibilities: [
      'Organização em tribos: Pharma, Varejo e Distribuição (V&D) e Benefício Farmácia (BF)',
      'Product Managers definem requisitos e prioridades',
      'Product Designers cuidam da experiência de uso (UX)',
      'Validam as entregas antes de chegarem ao cliente',
    ],
    internalClients: ['Pharma e Trade', 'Varejo e Distribuidoras', 'Tecnologia'],
    externalClients: [],
    relatesTo: ['operacoes'],
    dependsOn: ['tecnologia'],
    businessContribution: 'Garante que a empresa construa as soluções certas, na ordem certa.',
    customerContribution: 'Transforma a necessidade do cliente em funcionalidades simples de usar.',
    position: { x: 62, y: 20 },
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia',
    color: 'mint',
    purpose: 'Construir e manter as plataformas e os sistemas que sustentam as soluções da Funcional.',
    responsibilities: [
      'Desenvolvimento das soluções Pharma, Varejo e Distribuição e Benefício Farmácia',
      'Produtos de dados e ciência de dados',
      'Sistemas corporativos',
      'Segurança, infraestrutura, banco de dados e sustentação',
    ],
    internalClients: ['Produtos', 'Operações', 'Demais áreas (sistemas corporativos)'],
    externalClients: [],
    relatesTo: [],
    dependsOn: [],
    businessContribution: 'Mantém as plataformas que processam as transações da Funcional funcionando com segurança.',
    customerContribution: 'Garante que portais, aplicativos e sistemas estejam disponíveis e seguros.',
    position: { x: 90, y: 50 },
  },
  {
    id: 'operacoes',
    name: 'Operações',
    color: 'plum',
    purpose: 'Fazer as soluções funcionarem no dia a dia para os clientes.',
    responsibilities: [
      'Operação BF: processos, melhoria contínua, negócios corporativos e atendimento',
      'Operação Pharma: serviço ao cliente, credenciamento e operação dos programas da indústria',
      'Operação Fidelize/Trade',
    ],
    internalClients: ['Pharma e Trade', 'Varejo e Distribuidoras'],
    externalClients: ['Indústria farmacêutica', 'Farmácias credenciadas', 'Empresas', 'Pacientes e beneficiários'],
    relatesTo: [],
    dependsOn: ['tecnologia'],
    businessContribution: 'Entrega o que foi vendido e mantém a qualidade do serviço ao longo do contrato.',
    customerContribution: 'É quem atende o cliente quando ele precisa de ajuda no dia a dia.',
    position: { x: 62, y: 80 },
  },
]