# Minha jornada & a Funcional

Apresentação interativa de **Richard Moraes**, Jovem Aprendiz de Tecnologia na Funcional.
O site substitui uma apresentação em PDF/PowerPoint e reúne duas atividades:

1. **Minha jornada na Funcional**: cinco capítulos (O que aprendi, O que me desafiou, Quem fez diferença, O que mudou em mim, Próximos passos) e as perguntas de encerramento.
2. **Mapa da empresa**: mapa interativo das áreas e de como elas se conectam, com os fluxos de trabalho até o resultado para o cliente.

É um site estático, sem backend, publicado gratuitamente no GitHub Pages.

---

## Tecnologias

| Ferramenta | Uso |
| --- | --- |
| React 19 + TypeScript | Interface e tipagem |
| Vite | Servidor de desenvolvimento e build |
| Tailwind CSS v4 | Estilos e tokens da paleta da Funcional |
| Motion | Animações e transições |
| Lucide React | Ícones |
| @fontsource (Bricolage Grotesque, Figtree) | Fontes locais: a apresentação funciona sem internet |

O mapa é desenhado com HTML (nós acessíveis por teclado) sobre uma camada SVG (linhas), sem bibliotecas extras.
O shadcn/ui não foi usado: os poucos componentes necessários (botão, chip, modal) são simples e foram escritos no próprio projeto, o que evita dependências desnecessárias.

---

## Como executar

Pré-requisito: **Node.js 20 ou superior**.

```bash
npm install       # instala as dependências
npm run dev       # abre em http://localhost:5173
```

Outros comandos:

```bash
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # serve a pasta dist/ localmente para conferência
npm run typecheck # apenas verifica os tipos TypeScript
```

---

## Como apresentar

| Ação | Teclado | Botão |
| --- | --- | --- |
| Próximo / anterior | `→` `←` (ou `PageDown` `PageUp`, `Espaço`) | Setas no canto inferior direito |
| Primeiro / último slide | `Home` / `End` | — |
| Tela cheia | `F` | Ícone de expandir (barra superior) |
| Modo apresentação (esconde a interface; os controles reaparecem ao mexer o mouse) | `P` | Ícone de projetor |
| Ver todos os slides | — | Ícone de menu (☰) |
| Atalhos | `?` | Ícone de teclado |
| Fechar painel/menu | `Esc` | ✕ |

Cada slide tem um endereço próprio (ex.: `#/mapa`), então é possível recarregar a página ou abrir direto em um slide.
Passadores de slide (clickers) que enviam `PageDown`/`PageUp` funcionam sem configuração.

---

## Como editar o conteúdo

**Todo o conteúdo fica em `src/data/`.** Não é preciso mexer nos componentes.

### Convenção: campos "A preencher"

- Texto com valor `null` → aparece na tela como um bloco tracejado **"A preencher"**.
- Lista vazia `[]` → aparece como **"Ainda não cadastrado"**.
- Para quebrar um texto em parágrafos, use `\n\n` dentro das aspas.

```ts
body: null,                                   // aparece como "A preencher"
body: 'Aprendi a trabalhar em equipe...',     // aparece o texto
```

### Textos gerais, abertura e encerramento: `src/data/presentation.ts`

- `presenter`: nome e cargo.
- `opening`: título, subtítulo e os cartões das duas atividades.
- `companyMapIntro` / `connectionsIntro`: títulos das seções 03 e 04.
- `closing`: reflexão final, mensagem e agradecimento.

### Jornada: `src/data/journey.ts`

Cada capítulo tem:

| Campo | O que é |
| --- | --- |
| `title` | Título (conforme a atividade original) |
| `body` | Texto principal |
| `highlight` | Frase curta de destaque (cartão colorido) |
| `image` | Imagem opcional: `{ src: 'assets/jornada/foto.jpg', alt: 'Descrição' }`; coloque o arquivo em `public/assets/jornada/` |
| `guide` | Orientação exibida só enquanto o capítulo está vazio |
| `color` | Cor de destaque: `'lime' \| 'sand' \| 'lilac' \| 'sky' \| 'mint' \| 'plum' \| 'tangerine'` |

Em `reflection` ficam as duas perguntas de encerramento (`answer`) e a frase
"Para isso, uma atitude que vou começar a praticar é..." (`commitment.answer`).

### Áreas da empresa: `src/data/company-areas.ts`

> ⚠️ O arquivo vem com **áreas de exemplo** (Área A–F, marcadas com `isExample: true`) só para demonstrar o mapa. Elas **não** representam departamentos reais. Enquanto existirem, o site mostra um aviso.

Para cadastrar uma área:

```ts
{
  id: 'tecnologia',                 // único, sem espaços
  name: 'Tecnologia',
  color: 'sky',
  purpose: 'Por que a área existe...',
  responsibilities: ['...', '...'],
  internalClients: ['...'],
  externalClients: 'nao-se-aplica', // ou ['...'], ou [] (não cadastrado)
  relatesTo: ['outra-area'],        // ids: relação sem direção
  dependsOn: ['outra-area'],        // ids: áreas das quais esta depende
  businessContribution: '...',
  customerContribution: '...',
  // position: { x: 50, y: 20 },    // opcional: posição fixa no mapa (0–100)
}
```

- **"Quais áreas dependem dela"** é calculado automaticamente a partir do `dependsOn` das outras áreas.
- Sem `position`, as áreas são distribuídas automaticamente em círculo.
- Ids inexistentes são ignorados, com um aviso no console durante o desenvolvimento.
- Se a lista ficar vazia, o mapa mostra um estado vazio com instruções.

### Conexões e fluxos: `src/data/connections.ts`

> ⚠️ O arquivo vem com um **fluxo de exemplo** (`isExample: true`), apenas estrutural.

```ts
{
  id: 'atendimento',
  title: 'Nome do fluxo',
  description: 'Objetivo do fluxo...',
  steps: [
    { areaId: 'area-x', role: 'origem', description: '...' },
    { areaId: 'area-y', role: 'intermediaria', description: '...' },
    { label: 'Equipe externa', role: 'destino', description: '...' }, // nome livre
  ],
  dependencies: ['area-z'],   // áreas das quais o fluxo depende
  customerOutcome: 'O que o cliente percebe ao final...',
}
```

Com mais de um fluxo cadastrado, aparecem abas para alternar entre eles. O botão **"Percorrer fluxo"** destaca as etapas uma a uma durante a apresentação.

### Ordem dos slides: `src/lib/slides.ts`

Novos capítulos em `journey.ts` geram slides automaticamente. Para reordenar seções, altere `buildSlides()`.

---

## Estrutura do projeto

```
public/assets/brand/        Logotipos oficiais (PNG)
src/
  data/                     ← CONTEÚDO EDITÁVEL
    presentation.ts         apresentador, abertura, títulos e encerramento
    journey.ts              capítulos e reflexões da jornada
    company-areas.ts        áreas da empresa (nós do mapa)
    connections.ts          fluxos de trabalho
  types/                    tipos TypeScript (conteúdo, jornada, áreas, fluxos, slides)
  lib/                      regras: montagem dos slides, grafo das áreas, cores, caminhos de arquivos
  hooks/                    navegação, teclado, tela cheia, medidas, inatividade
  components/
    layout/                 barra superior, controles, progresso, menu, moldura dos slides
    presentation/           abertura, encerramento, renderizador e contexto
    journey/                introdução, capítulos, linha do tempo, reflexões
    company-map/            mapa, nós, linhas, painel e lista (celular)
    connections/            diagrama de fluxo, etapas e abas
    ui/                     botão, chip, modal, textos editáveis, estados vazios, grafismos
  pages/PresentationPage.tsx  orquestra slides, menus e modos de exibição
  styles/index.css          paleta oficial, fontes e variante de tema claro
```

Logotipos utilizados: versão **amarela** (`PositivaAmarelo`) sobre o verde escuro e versão **verde** (`PositivaVerde`) sobre fundos claros, escolhidas automaticamente pelo tema de cada slide.

---

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie o projeto para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Apresentação Minha jornada & a Funcional"
   git branch -M main
   git remote add origin https://github.com/USUARIO/NOME-DO-REPOSITORIO.git
   git push -u origin main
   ```
2. No GitHub, acesse **Settings → Pages** e em **Source** selecione **GitHub Actions**.
3. A cada `push` na `main`, o workflow `.github/workflows/deploy.yml` gera o build e publica em:
   `https://USUARIO.github.io/NOME-DO-REPOSITORIO/`

O subcaminho é configurado automaticamente com o nome do repositório (variável `BASE_PATH` em `vite.config.ts`).
O andamento do deploy pode ser acompanhado na aba **Actions**.

> Se o repositório se chamar `USUARIO.github.io` (site na raiz), altere no workflow `BASE_PATH` para `/`.

Para testar localmente o build com subcaminho:

```bash
export BASE_PATH=/NOME-DO-REPOSITORIO/
npm run build && npm run preview   # abra http://localhost:4173/NOME-DO-REPOSITORIO/
```
