# 🇧🇷 Brasil Transparente — O Mapa dos Impostos

[![React 19](https://img.shields.io/badge/React-19.2-61dafb?logo=react&logoColor=black)](https://react.dev)
[![Vite 6](https://img.shields.io/badge/Vite-6.x-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Gemini API](https://img.shields.io/badge/Google%20Gemini-GenAI%20SDK-4285f4?logo=googlegemini&logoColor=white)](https://ai.google.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contribuição)

**Portal educacional interativo sobre o sistema tributário brasileiro no horizonte de 2026.** Explica, com dados ilustrativos baseados na Reforma Tributária ([EC 132/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm)), **quais impostos existem, quem os cobra, para onde vai o dinheiro e o que muda com o IVA Dual (CBS/IBS)**.

---

## 📌 Por que este projeto existe?

A cidadania fiscal no Brasil esbarra na complexidade: são dezenas de tributos federais, estaduais e municipais, com nomes técnicos e destinos pouco transparentes. O **Brasil Transparente** traduz esse sistema em uma experiência visual e didática — um mapa navegável dos impostos, com simuladores, comparativos internacionais, linha do tempo da reforma e um assistente de IA especializado.

> ⚠️ **Aviso:** os valores e contadores exibidos são **ilustrativos/educativos**, calculados a partir de estimativas públicas de arrecadação. Este portal não é uma ferramenta oficial do governo.

---

## ✨ Funcionalidades

| Módulo | Componente | Descrição |
| :--- | :--- | :--- |
| 🧭 **Mapa de Impostos 2026** | [`TaxExplorer.tsx`](components/TaxExplorer.tsx) + [`SphereTabs.tsx`](components/SphereTabs.tsx) | Catálogo com **17 tributos** (IRPF, CBS, IBS, IPVA, IPTU, ICMS→IBS, etc.) filtráveis por **esfera** (Federal/Estadual/Municipal) e **categoria** (Consumo/Renda/Patrimônio/Trabalho), com modal de detalhes, histórico, fato gerador e destino da arrecadação. No site estático ([`docs/`](docs/index.html)), a cobertura é ampliada para **24 tributos (12 federais · 6 estaduais · 6 municipais)** com base legal por artigo, faixas de alíquota, contribuinte, periodicidade e **aba de destinação** com percentuais e vinculações legais. |
| ⚡ **Impostômetro** | [`Impostometro.tsx`](components/Impostometro.tsx) | Contador de arrecadação nacional em tempo real (incremento simulado ~R$ 101 mil/segundo). |
| 🔄 **Entenda o IVA Dual** | [`ReformSection.tsx`](components/ReformSection.tsx) | Explicação da reforma: CBS (federal), IBS (estadual/municipal) e Imposto Seletivo, com status de cada tributo (`Será Extinto`, `Fundido`, `Permanece`, `Novo`). |
| 🧾 **Simulador de Preço** | [`Simulator.tsx`](components/Simulator.tsx) | Compositor "O que compõe o preço?" — decompõe o preço final em tributos e custo real. |
| 📊 **Gráficos Setoriais** | [`Charts.tsx`](components/Charts.tsx) | Visualizações com [Recharts](https://recharts.org) — "Onde o Leão morde mais?" por setor. |
| 🌍 **Comparativo OCDE** | [`InternationalComparison.tsx`](components/InternationalComparison.tsx) | Carga tributária do Brasil vs. outros países (% do PIB). |
| 🤖 **Assistente Fiscal IA** | [`AISearch.tsx`](components/AISearch.tsx) + [`geminiService.ts`](services/geminiService.ts) | Chat com **Google Gemini** restrito a temas tributários, com guardrails de neutralidade política no *system instruction*. |
| 📚 **Dicionário do Cidadão** | [`Glossary.tsx`](components/Glossary.tsx) | Glossário de termos fiscais (alíquota, base de cálculo, fato gerador…). |
| 🏗️ **Jornada do Preço** | [`SupplyChainVisual.tsx`](components/SupplyChainVisual.tsx) | Encadeamento tributário ao longo da cadeia de produção. |
| 💸 **Para onde vai?** | [`SocialInvestment.tsx`](components/SocialInvestment.tsx) | Aplicação da arrecadação em saúde, educação, segurança, etc. |
| ⚖️ **Pirâmide da Injustiça** | [`IncomeImpactComparison.tsx`](components/IncomeImpactComparison.tsx) | Impacto relativo da carga tributária por faixa de renda. |
| 🏛️ **Setores Estratégicos** | [`PrivatizationGuide.tsx`](components/PrivatizationGuide.tsx) | Debate educativo sobre controle estatal vs. privado. |
| 💡 **Dica do Dia** | [`DailyTip.tsx`](components/DailyTip.tsx) | Curiosidade fiscal rotativa. |
| 📢 **Monetização** | [`AdUnit.ts`](components/AdUnit.ts) | Placeholders de publicidade (leaderboard, rectangle, in-feed) para sustentabilidade do portal. |

### Deep-linking

A rota `?tax=<id>` (ex.: [`/?tax=cbs`](http://localhost:3000/?tax=cbs)) abre automaticamente o modal do tributo correspondente e rola até a seção `#transparencia` — ver [`App.tsx:29-42`](App.tsx:29). O mesmo padrão vale para o catálogo estático: [`/?tax=icms`](https://dalhkedu.github.io/mapa-impostos/?tax=icms).

---

## 🧾 Repartição de Receitas (CF, arts. 155, 156 e 158)

O catálogo reflete o **regime constitucional de partilha tributária**, que define quem arrecada e com quem o produto divide:

| Artigo | Competência | Repartição obrigatória |
| :--- | :--- | :--- |
| **Art. 155** | **Estados/DF**: ITCMD (I), ICMS (II), IPVA (III) | **50% do IPVA** vai ao município de registro (art. 158, III); **25% do ICMS** é transferido aos municípios — 75% por valor adicionado e 25% proporcional às exportações (art. 158, IV). |
| **Art. 156** | **Municípios**: IPTU (I), ITBI (II), ISS (III) | Não vinculados em regra, mas compõem a **base do FUNDEB**: 20% do produto de IPTU, ITBI e ISS (ADCT, art. 60, EC 108/2020), além dos pisos de aplicação em educação (25%, art. 212) e saúde (15%, EC 29/2000). |
| **Art. 158** | Participação dos **Municípios** | 50% do ITR sobre imóveis ali situados (100% se fiscalizarem); 50% do IPVA; 25% do ICMS; cota do FPM — **22,5% do IR+IPI** (art. 159, II). |
| **Art. 159** | Fundos de participação | **FPE**: 48% do IR+IPI a Estados/DF; **FPM**: 22,5% a Municípios; 2,5% a programas de financiamento Norte/Nordeste/Centro-Oeste. |

> 🔎 Cada tributo em [`docs/taxes.js`](docs/taxes.js) traz o campo **`destinacao`** com percentuais aproximados e a vinculação legal correspondente (FUNDEB, SUS, fundos estaduais/municipais de saúde, educação, segurança, meio ambiente, cultura, previdência, saneamento e mobilidade).

---

## 🏛️ Arquitetura e Estrutura do Projeto

SPA **client-side** em React 19, sem backend próprio: os dados tributários são estáticos ([`data/taxData.ts`](data/taxData.ts)) e a IA conversa diretamente com a API do Gemini via SDK [`@google/genai`](services/geminiService.ts).

```text
mapa-impostos/
├── App.tsx                  # Composição da página, filtros de esfera/categoria,
│                            # modal de detalhes do tributo e deep-link ?tax=
├── index.tsx                # Bootstrap React (createRoot + StrictMode)
├── types.ts                 # Domínio: enums Sphere/Category/ReformStatus,
│                            # interfaces Tax e GlossaryTerm
├── data/
│   └── taxData.ts           # TAX_DATA (17 tributos) + GLOSSARY_DATA
├── services/
│   └── geminiService.ts     # askTaxAssistant() — chamada ao Gemini com guardrails
├── components/              # 18 componentes de UI (ver tabela de Funcionalidades)
├── docs/                    # 🌐 Site estático publicado no GitHub Pages
│   ├── index.html           # Catálogo interativo (grid + filtros + modal + animações)
│   ├── catalog.css          # Estilos do catálogo (dark mode por padrão)
│   ├── catalog.js           # Filtros, busca, expansão, impostômetro, deep-link
│   ├── taxes.js             # Espelho ampliado de TAX_DATA: 24 tributos com
│   │                        # base legal, alíquotas, contribuinte, periodicidade
│   │                        # e destinação (vinculações legais)
│   ├── documentacao.html    # Documentação deste README em site navegável
│   ├── styles.css           # Estilos da página de documentação
│   └── script.js            # Interações da página de documentação
├── index.html               # Shell Vite (Tailwind CDN + Font Awesome + import map)
├── vite.config.ts           # Porta 3000, alias @, injeção de GEMINI_API_KEY
├── metadata.json            # Metadados do Google AI Studio
└── package.json             # Scripts e dependências
```

**Fluxo de dados:** `TAX_DATA` → filtros em [`App.tsx`](App.tsx) (`useMemo` por esfera/categoria) → `TaxExplorer` → seleção → `TaxDetailModal`. A IA é invocada imperativamente por `askTaxAssistant(question)` a partir de `AISearch`.

---

## 🛠️ Stack Tecnológica & Dependências

| Camada | Tecnologia | Versão | Papel |
| :--- | :--- | :--- | :--- |
| **UI Library** | React + React DOM | `^19.2.3` | Componentização e renderização |
| **Build/Dev** | Vite | `^6.2.0` | Dev server (porta 3000) e bundling |
| **Linguagem** | TypeScript | `~5.8.2` | Tipagem estática (target ES2022) |
| **Gráficos** | Recharts | `^3.6.0` | Charts setoriais e comparativos |
| **IA** | `@google/genai` | `^1.35.0` | Assistente fiscal (modelo `gemini-3-flash-preview`) |
| **Estilo** | Tailwind CSS (CDN) | 3.x via CDN | Utilitários de estilo |
| **Ícones** | Font Awesome (CDN) | 6.4.0 | Ícones (`fa-solid …` em `TAX_DATA.icon`) |
| **Tipos Node** | `@types/node` | `^22.14.0` | Tipos de ambiente |
| **Plugin React** | `@vitejs/plugin-react` | `^5.0.0` | Fast Refresh / Babel |

> 💡 O `index.html` usa **import maps + esm.sh** e Tailwind via CDN (padrão dos apps gerados no Google AI Studio). Em produção recomenda-se migrar Tailwind para PostCSS e instalar dependências via npm.

---

## ✅ Pré-requisitos

| Ferramenta | Versão mínima | Verificar com |
| :--- | :--- | :--- |
| [Node.js](https://nodejs.org) | **18.20+** (recomendado **20 LTS** ou **22 LTS**) | `node -v` |
| [npm](https://www.npmjs.com) | 9+ (acompanha o Node) | `npm -v` |
| Chave da API Gemini | — | [Google AI Studio](https://aistudio.google.com/apikey) |
| Navegador moderno | Chrome/Edge/Firefox/Safari atuais | — |

---

## 🚀 Instalação e Execução

```bash
# 1. Clone o repositório
git clone https://github.com/dalhkedu/mapa-impostos.git
cd mapa-impostos

# 2. Instale as dependências
npm install

# 3. Configure a chave da API Gemini
#    Crie o arquivo .env.local na raiz:
echo "GEMINI_API_KEY=cole_sua_chave_aqui" > .env.local
#    (no cmd.exe do Windows, sem aspas: echo GEMINI_API_KEY=cole_sua_chave_aqui> .env.local)

# 4. Suba o servidor de desenvolvimento (porta 3000)
npm run dev
# → http://localhost:3000

# 5. Build de produção (gera dist/)
npm run build

# 6. Pré-visualize o build
npm run preview
```

O Vite injeta a chave em `process.env.API_KEY` e `process.env.GEMINI_API_KEY` no bundle via [`vite.config.ts:13-16`](vite.config.ts:13) — leia a seção de segurança abaixo.

---

## 🔐 Variáveis de Ambiente

| Variável | Arquivo | Obrigatória | Descrição |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | `.env.local` | Sim (para a IA) | Chave da API do Google Gemini. Sem ela, o app carrega, mas o assistente fiscal retorna mensagem de erro. |

```dotenv
# .env.local (NUNCA commitado — ver .gitignore: "*.local")
GEMINI_API_KEY=SuaChAvE-Aqui
```

> ⚠️ **Segurança:** por ser uma SPA, a chave é **embaralhada no bundle do cliente** (`define` do Vite). Aceitável para desenvolvimento/local; para produção, faça o proxy das chamadas do Gemini por um backend ou Cloud Function com restrição de quota.

---

## 📖 Exemplos de Uso

### Perguntar ao assistente fiscal (programaticamente)

```ts
// services/geminiService.ts
import { askTaxAssistant } from './services/geminiService';

const answer = await askTaxAssistant('O que muda para o ICMS com a reforma?');
console.log(answer);
// → Resposta didática sobre a transição ICMS → IBS, máx. 3 parágrafos,
//   restrita a temas tributários (guardrails no systemInstruction).
```

### Adicionar um novo tributo ao mapa

```ts
// data/taxData.ts — basta acrescentar um objeto à array TAX_DATA
{
  id: 'iof',
  name: 'Imposto sobre Operações Financeiras',
  acronym: 'IOF',
  sphere: Sphere.FEDERAL,
  category: Category.CONSUMO,
  history: 'Criado em 1966; alíquotas flexíveis por decreto.',
  creator: 'Governo Federal',
  event: 'Operações de crédito, câmbio e seguros.',
  destination: ['Ajuste fiscal', 'Política monetária'],
  reformStatus: ReformStatus.PERMANECE,
  icon: 'fa-credit-card',
  description: 'Imposto regulatório sobre operações financeiras.',
  curiosity: 'É usado como termômetro da política econômica.'
}
```

### Deep-link para um tributo específico

```text
https://<seu-site>/ ?tax=ibs
```

Abre o modal de detalhes do IBS automaticamente ([`App.tsx:29-42`](App.tsx:29)).

---

## 🌐 GitHub Pages (site de documentação)

O diretório [`docs/`](docs/) contém o **site estático publicado no GitHub Pages** (HTML + CSS + JS puros, sem build):

- **[`docs/index.html`](docs/index.html)** → 🧭 **Catálogo interativo** — grid dos 17 tributos com filtros por esfera/categoria, busca, expansão em modal com detalhes (histórico, fato gerador, destino, curiosidade), impostômetro animado, deep-link `?tax=<id>` e dark mode por padrão.
- **[`docs/documentacao.html`](docs/documentacao.html)** → 📚 Documentação navegável que replica este README (sidebar fixa, seções ancoradas, scroll-spy).

O `README.md` da raiz serve **apenas como documentação do repositório no GitHub** — ele não é publicado como página (o Pages aponta para `/docs`, onde o `index.html` é o catálogo).

### Como habilitar

1. Faça push do repositório para o GitHub:
   ```bash
   git add .
   git commit -m "docs: add README and static documentation site"
   git push origin main
   ```
2. No GitHub, acesse **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
4. Em **Branch**, escolha `main` (ou `master`) e a pasta **`/docs`**. Clique em **Save**.
5. Aguarde o deploy (~1 min) e acesse:
   ```text
   https://dalhkedu.github.io/mapa-impostos/
   ```

> ℹ️ Alternativa: use a action oficial `actions/deploy-pages` apontando para `docs/`. Para publicar **o app React** (não a doc) no Pages, seria necessário configurar `base: '/mapa-impostos/'` no [`vite.config.ts`](vite.config.ts) e publicar `dist/` — o site em `docs/` não exige isso.

Para testar localmente: `npx serve docs` ou abra [`docs/index.html`](docs/index.html) direto no navegador.

---

## 🤝 Contribuição

Contribuições são bem-vindas! Siga o fluxo:

1. **Fork** o projeto e crie uma branch a partir de `main`:
   ```bash
   git checkout -b feat/novo-tributo-iof
   ```
2. **Padrão de commits** — [Conventional Commits](https://www.conventionalcommits.org/pt-br/):
   `feat:` nova funcionalidade · `fix:` correção · `docs:` documentação · `refactor:` refatoração · `style:` formatação · `test:` testes · `chore:` manutenção
3. **Diretrizes de código:**
   - TypeScript estrito nos tipos de domínio ([`types.ts`](types.ts)); prefira `enum`/`interface` existentes.
   - Novos tributos **devem** entrar em `TAX_DATA` com `id` único kebab-case e ícone Font Awesome válido.
   - Mantenha o tom **educacional e neutro** (sem viés partidário) — espelhe os guardrails do [`geminiService.ts`](services/geminiService.ts).
   - Citações de legislação (EC 132/2023, LC 214/2025) devem ser verificadas em fonte oficial.
4. Rode `npm run build` para garantir que não há erros de tipo/bundle.
5. Abra um **Pull Request** descrevendo motivação e impacto; anexe screenshots para mudanças de UI.

---

## 🧯 Troubleshooting

| Sintoma | Causa provável | Solução |
| :--- | :--- | :--- |
| `npm install` falha com `Invalid name` | O campo `name` em [`package.json`](package.json) contém `:` (gerado pelo AI Studio) | Renomeie para `"brasil-transparente-mapa-dos-impostos"` — não afeta o runtime. |
| Chat da IA responde *"não consegui processar"* | `GEMINI_API_KEY` ausente/expirada ou cota esgotada | Crie a chave em [AI Studio](https://aistudio.google.com/apikey), grave em `.env.local` e **reinicie** `npm run dev`. |
| Erro `400 API key not valid` | Chave incorreta ou com espaços | Confira o valor exato; não use aspas no `.env.local`. |
| Porta 3000 ocupada (`EADDRINUSE`) | Outro processo no 3000 | `npm run dev -- --port 3001` ou encerre o processo anterior. |
| Página em branco no build | Abrir `dist/index.html` via `file://` | Sirva com `npm run preview` ou `npx serve dist`. |
| `vite build` gera só `index.html` (1 módulo) | Faltava o script de entrada no `index.html` | Já corrigido: `<script type="module" src="/index.tsx"></script>` no body do [`index.html`](index.html). |
| Aviso `chunks are larger than 500 kB` | Bundle único com React + Recharts + GenAI | Inofensivo; para otimizar, use `manualChunks`/`import()` dinâmico no [`vite.config.ts`](vite.config.ts). |
| Estilos quebrados / sem Tailwind | Bloqueio do CDN (tailwindcss.com / esm.sh) em rede corporativa | Libere os CDNs ou migre Tailwind/dependências para o bundle npm. |
| Ícones ausentes (fa-…) | Falha ao carregar Font Awesome CDN | Verifique conexão ou faça self-host dos ícones. |
| IA responde em outro idioma/assunto | Prompt fora do escopo tributário | Os guardrails bloqueiam temas alheios por design; reformule a pergunta. |

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE).

Os dados tributários são ilustrativos e baseados em legislação pública (EC 132/2023); não constituem aconselhamento fiscal, jurídico ou contábil.

## 🙏 Créditos

- **Domínio/legislação:** Reforma Tributária — [EC 132/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm) e [LC 214/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/lc214.htm); referências de carga tributária: OCDE/IBGE.
- **Tecnologia:** React, Vite, Recharts, Tailwind CSS, Font Awesome, Google Gemini.
- **Origem:** projeto iniciado no [Google AI Studio](https://aistudio.google.com) e evoluído como portal independente de educação fiscal.
- **Mantido pela comunidade** do Brasil Transparente.

---

<div align="center">

**Feito com ❤️ para o cidadão brasileiro entender para onde vai o seu dinheiro.**

[⬆ Voltar ao topo](#-brasil-transparente--o-mapa-dos-impostos)

</div>
