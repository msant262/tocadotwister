# Toca do Twister 🐭

Site completo sobre criação de Ratos Twister no Brasil. Desenvolvido com React 19.2, TypeScript, Vite 7.2.7 e anime.js.

## 🎨 Design System — "Minimalista Quente"

Base monocromática quente com um único acento de marca (sálvia dessaturado).
Superfícies flat, divisórias hairline, sem sombras nem gradientes.

### Cores
- **Bone** (#FAF7F2): fundo quente
- **Card** (#F1ECE2) / **Card 2** (#EAE3D6): superfícies e zebras
- **Line** (#E3DCCD): divisórias hairline
- **Ink** (#33302A): títulos e texto principal
- **Soft** (#7C766A): texto secundário
- **Verde Sálvia** (#6F8266): único acento de marca + semântica de sucesso
- **Sage Tint** (#E6EBE0): painéis de destaque e estados positivos
- **Âmbar** (#C99A35) + **Mustard Tint** (#F1E3BC): reservados a avisos
- **Névoa** (#E9EEEF): detalhes de higiene e informação
- **Danger Tint** (#F2E0D9) / **Error** (#A8503C): estados de perigo

### Tipografia
- **Display e corpo**: Satoshi (400/500/700/900)
- **Dados, labels e badges**: JetBrains Mono (uppercase, tracking largo)

### Estrutura
- Cada página escopa seu CSS sob uma classe raiz (`.page-basico`, `.page-artigo`, …)
  para evitar vazamento de estilos entre rotas.
- Tokens centralizados em `src/index.css` (CSS variables) e `src/styles/`.

## 🚀 Tecnologias

- React 19.2
- TypeScript
- Vite 7.2.7
- React Router DOM 7.1.0
- anime.js 3.2.2

## 📦 Instalação

```bash
npm install
```

## 🛠️ Desenvolvimento

```bash
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 📄 Estrutura de Páginas

### Páginas Principais
- **Home**: Página inicial com visão geral
- **O Básico**: Informações para iniciantes
- **Habitação**: Guia sobre gaiolas e substratos
- **Alimentação**: Nutrição e alimentos permitidos/proibidos
- **Enriquecimento Ambiental**: Brinquedos, DIY e foraging
- **Brasil vs. Europa**: Comparação de padrões

### Ferramentas Interativas
- **Calculadora de Gaiola**: presets de tamanhos comuns, grupo desejado, volume necessário
- **Quiz**: 12 perguntas com categorias, explicação imediata, desempenho por área e revisão
- **Checklist do Novo Tutor**: 18 itens de preparação com progresso salvo no navegador
- **Base de Alimentos**: busca e filtros por status (seguro, moderação, tóxico) e categoria

### Artigos SEO
1. Rato Twister cheira mal? Como evitar odores na gaiola
2. Por que não posso ter apenas um rato Twister?
3. Lista completa de alimentos tóxicos para ratos
4. Quanto custa ter um rato Twister no Brasil? (Tabela de gastos)
5. Como apresentar um rato novo para o grupo (Introdução)
6. Rato Twister vs. Hamster: diferenças e qual pet combina com você
7. Doenças comuns em Ratos Twister: sinais, prevenção e quando ir ao veterinário
8. Primeiros dias com seu Rato Twister: checklist completo do novo tutor
9. Como limpar a gaiola de ratos Twister: rotina, frequência e produtos seguros
10. Rato Twister para crianças: prós, contras e regras de segurança
11. Frutas seguras para ratos Twister: tabela do que pode e do que evitar
12. Rato Twister idoso: cuidados, adaptações e qualidade de vida
13. Rato Twister macho ou fêmea: diferenças de temperamento, tamanho e cuidados

## 🔍 SEO & Agentes de IA

O build de produção gera um site totalmente estático e legível por máquinas:

- **Prerender** (`scripts/prerender.mjs`): cada rota vira HTML completo com conteúdo,
  `title`, `description`, `canonical`, Open Graph, Twitter Card e JSON-LD
  (WebSite, WebPage, Article, FAQPage, BreadcrumbList, WebApplication, Organization).
- **Markdown**: cada página também existe em `.md` (ex.: `/artigos/cheira-mal.md`),
  referenciada no HTML com `rel="alternate" type="text/markdown"`.
- **`llms.txt` e `llms-full.txt`**: índice curado e conteúdo completo para LLMs.
- **`sitemap.xml` e `robots.txt`**: gerados no build, com crawlers de IA liberados.
- **`og-image.png`**: gerada automaticamente no build.
- **`404.html`**: shell SPA sem conteúdo prerenderizado.
- **WebMCP** (`src/lib/webmcp.ts`): registra as ferramentas `buscar-conteudo`,
  `ler-artigo`, `listar-guias` e `calcular-gaiola` para agentes compatíveis
  (`window.toolManager`, com fallback para `document.modelContext`).
  Em navegadores sem suporte é no-op.

### Build de produção

```bash
npm run build:static   # tsc + vite build + prerender (requer: npx playwright install chromium)
```

O workflow do GitHub Pages (`.github/workflows/main.yml`) já executa esse pipeline
a cada push na `main`.

## 📱 Mobile First

O site foi desenvolvido com abordagem Mobile First, garantindo experiência otimizada em dispositivos móveis.

## ✨ Animações

Animações suaves implementadas com anime.js para melhorar a experiência do usuário.

## 📝 Licença

Este projeto é privado.
