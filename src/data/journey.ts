/**
 * Atividade 01 — Minha jornada na Funcional.
 *
 * COMO EDITAR
 * - `body`: texto principal do capítulo. Cada item da lista vira um parágrafo.
 * - `highlight`: frase curta de destaque.
 * - `image`: { src: 'assets/jornada/arquivo.jpg', alt: 'descrição' } — coloque
 *   o arquivo em public/assets/jornada/.
 * - `guide`: orientação exibida somente enquanto o capítulo não tem texto.
 *
 * Campos com `null` aparecem como "A preencher".
 */
import type { JourneyContent } from '../types/journey'

export const journey: JourneyContent = {
  intro: {
    title: 'Minha jornada na Funcional',
    description: [
      'Cheguei à Funcional como Jovem Aprendiz de Tecnologia e encontrei meu lugar no time de Reposição, atuando como QA Tester.',
      'Estes são os aprendizados, os desafios e as pessoas que marcaram meus primeiros meses, e os próximos passos que quero dar.',
    ].join('\n\n'),
  },

  chapters: [
    {
      id: 'aprendizados',
      title: 'O que aprendi',
      guide: 'Conhecimentos, ferramentas e comportamentos que você desenvolveu.',
      body: [
        'Conheci a área de QA, que eu não conhecia antes, e entendi a importância de um time de QA dentro de uma empresa: quanto melhor o time de QA, menos bugs e erros chegam ao cliente.',
        'Vi na prática como um trabalho em equipe eficiente sempre traz ótimos resultados.',
        'Passei a usar mais o terminal e aprendi comandos que eu ainda não conhecia.',
      ].join('\n\n'),
      highlight: 'QA é a última barreira entre o erro e o cliente.',
      image: null,
      color: 'lilac',
    },
    {
      id: 'desafios',
      title: 'O que me desafiou',
      guide: 'Situações difíceis e como você lidou com elas.',
      body: [
        'Meus primeiros dias foram de configuração: liberação de acessos e preparação de todo o ambiente na minha máquina, com os dumps de banco e os arquivos do Git que uso para rodar o ambiente local dos testes. Hoje tenho acesso a todos os ambientes de que preciso e realizo os testes com tranquilidade.',
        'No início, eu também não entendia até onde um teste precisava ir, nem os termos do processo: tickets, subtasks, refinamento e critérios de aceite. Hoje consigo identificar o que preciso testar analisando os critérios de aceite e o refinamento.',
      ].join('\n\n'),
      highlight: 'Antes: "até onde vai esse teste?" Hoje: o critério de aceite me mostra o caminho.',
      image: null,
      color: 'tangerine',
    },
    {
      id: 'pessoas',
      title: 'Quem fez diferença',
      guide: 'Pessoas que apoiaram sua trajetória e por quê.',
      body: [
        'Carolina Mendonça (Treinamento e Desenvolvimento): fez minha integração no primeiro dia, apresentou os programas PBM, PSP,  PSD e PPG e mostrou que a Funcional vai muito além dos benefícios.',
        'Alan Tomé e Rafael Antunes (Devs do time de Reposição): prepararam minha máquina, me guiaram na instalação dos dumps e dos arquivos do Git e me ensinaram a subir o ambiente local e a acessar a branch de cada teste.',
        'Beatriz Snichelotto (Analista do time de Reposição): me ensinou o processo da squad de ponta a ponta, da análise do ticket à validação com o Product Manager.',
        'Kauan Alves (Aprendiz do Service Desk): entramos no mesmo dia, e ele sempre resolveu meus chamados com agilidade, para que meu trabalho não parasse.',
      ].join('\n\n'),
      highlight: 'Ninguém começa sozinho: cada pessoa aqui foi parte do meu primeiro capítulo.',
      image: null,
      color: 'sky',
    },
    {
      id: 'mudancas',
      title: 'O que mudou em mim',
      guide: 'Como você era no início e como se percebe hoje.',
      body: [
        'No começo, eu ficava inseguro em procurar um dos devs do meu time para preparar minha máquina, porque achava que estaria incomodando. Ele conversou comigo e disse que eu poderia procurá-lo sempre que precisasse.',
        'Hoje entro em contato e tiro minhas dúvidas com tranquilidade. Aprendi que pedir ajuda não é incomodar, é colaborar.',
      ].join('\n\n'),
      highlight: 'Antes, eu tinha receio de incomodar. Hoje, pergunto com confiança.',
      image: null,
      color: 'mint',
    },
    {
      id: 'proximos-passos',
      title: 'Próximos passos',
      guide: 'Objetivos e caminhos que você pretende seguir.',
      body: [
        'Meta 1: aprofundar meus conhecimentos em testes e começar a automatizá-los, para contribuir ainda mais com o time. Como: fazer cursos de testes manuais e de Cypress e automatizar cenários de teste.',
        'Meta 2: dominar as ferramentas que usamos no dia a dia, DBeaver e Ubuntu. Como: praticar e estudar comandos de SQL e de terminal Linux para ganhar agilidade no trabalho.',
      ].join('\n\n'),
      highlight: 'Do teste manual à automação: o próximo passo é o Cypress.',
      image: null,
      color: 'plum',
    },
  ],

  reflection: {
    title: 'Reflexões finais',
    questions: [
      {
        id: 'conselho',
        question: 'Que conselho você daria ao jovem aprendiz do seu primeiro dia?',
        answer:
          'Não tenha medo de perguntar: os times estão sempre dispostos a tirar dúvidas e a ajudar no seu desenvolvimento. E anote cada orientação, porque em algum momento algo vai fugir da memória.',
        color: 'lime',
      },
      {
        id: 'reconhecimento',
        question: 'Nos próximos meses, quero ser reconhecido(a) por...',
        answer:
          '...ser o QA Tester em quem o time confia para testar qualquer ticket, alguém que analisa cada documentação com atenção e garante qualidade em cada teste.',
        color: 'lilac',
      },
    ],
    commitment: {
      prompt: 'Para isso, uma atitude que vou começar a praticar é...',
      answer:
        '...me dedicar a cada teste, estudar as ferramentas e os processos do time e aplicar esse conhecimento nas minhas tarefas.',
    },
  },
}