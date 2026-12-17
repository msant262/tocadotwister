// WebMCP — expõe o conteúdo da Toca do Twister como ferramentas para agentes de IA.
// Spec atual: window.toolManager.registerTool com naturalLanguageProperties.
// Fallback: document.modelContext / navigator.modelContext (API antiga do Chrome).
// Em navegadores sem suporte, não faz nada (progressive enhancement).
import { artigosConfig } from '../pages/Artigos/artigos.config'

const ORIGIN = 'https://tocadotwister.com.br'

interface ToolExecuteOptions {
  signal?: AbortSignal
}
type ToolExecute<T> = (input: T, options: ToolExecuteOptions) => unknown | Promise<unknown>

interface NaturalLanguageProps {
  title: string
  description: string
  inputSchema: Record<string, unknown>
  annotations: {
    readOnlyHint: boolean
    untrustedContentHint: boolean
    consequentialHint: boolean
  }
}

interface ToolManagerLike {
  registerTool(tool: {
    name: string
    naturalLanguageProperties: NaturalLanguageProps
    execute: ToolExecute<never>
  }): Promise<void>
}

interface ModelContextLike {
  registerTool(tool: {
    name: string
    description: string
    inputSchema: Record<string, unknown>
    execute: ToolExecute<never>
  }): Promise<void>
}

interface WebMcpWindow extends Window {
  toolManager?: ToolManagerLike
}

function registerTool<T>(
  name: string,
  title: string,
  description: string,
  inputSchema: Record<string, unknown>,
  execute: ToolExecute<T>,
): void {
  const toolManager = (window as WebMcpWindow).toolManager
  const modelContext =
    (document as unknown as { modelContext?: ModelContextLike }).modelContext ||
    (navigator as unknown as { modelContext?: ModelContextLike }).modelContext

  try {
    if (toolManager) {
      void toolManager
        .registerTool({
          name,
          naturalLanguageProperties: {
            title,
            description,
            inputSchema,
            annotations: { readOnlyHint: true, untrustedContentHint: false, consequentialHint: false },
          },
          execute: execute as ToolExecute<never>,
        })
        .catch(() => {})
    } else if (modelContext) {
      void modelContext
        .registerTool({ name, description, inputSchema, execute: execute as ToolExecute<never> })
        .catch(() => {})
    }
  } catch {
    // WebMCP indisponível ou registro recusado — segue sem ferramentas.
  }
}

const guides = [
  { route: '/basico', title: 'O Básico para Iniciantes', description: 'O que é um Rato Twister, sociabilidade, inteligência e expectativa de vida.' },
  { route: '/habitacao', title: 'Habitação: A Gaiola Ideal', description: 'Espaço (0,5 m³ por rato), gaiolas, substratos e acessórios.' },
  { route: '/alimentacao', title: 'Alimentação e Nutrição', description: 'Ração, tabelas de alimentos permitidos e proibidos, hidratação.' },
  { route: '/enriquecimento', title: 'Enriquecimento Ambiental', description: 'Brinquedos DIY, foraging e layouts de gaiola.' },
  { route: '/brasil-europa', title: 'Recursos no Brasil', description: 'Produtos e serviços disponíveis no mercado brasileiro.' },
  { route: '/calculadora', title: 'Calculadora de Gaiola', description: 'Quantos ratos cabem na sua gaiola, a partir das dimensões.' },
  { route: '/quiz', title: 'Quiz do Tutor', description: 'Teste seus conhecimentos sobre criação responsável.' },
  { route: '/checklist', title: 'Checklist do Novo Tutor', description: 'Checklist interativo de preparação para a chegada dos ratos.' },
  { route: '/alimentos', title: 'Base de Alimentos', description: 'Busque se um alimento é seguro, moderado ou tóxico para ratos.' },
]

export function initWebMcp(): void {
  const hasSupport =
    (window as WebMcpWindow).toolManager ||
    (document as unknown as { modelContext?: unknown }).modelContext ||
    (navigator as unknown as { modelContext?: unknown }).modelContext
  if (!hasSupport) return

  registerTool<{ query: string }>(
    'buscar-conteudo',
    'Buscar na Toca do Twister',
    'Busca artigos e guias sobre criação de Ratos Twister no Brasil por palavra-chave. Retorna títulos, URLs e resumos; use ler-artigo para obter o texto completo.',
    {
      type: 'object',
      properties: { query: { type: 'string', description: 'Termo de busca, ex.: "gaiola", "cheiro", "hamster", "doença".' } },
      required: ['query'],
    },
    ({ query }) => {
      const q = query.trim().toLowerCase()
      const articleResults = artigosConfig
        .filter((a) => `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q))
        .map((a) => ({
          tipo: 'artigo',
          titulo: a.title,
          url: `${ORIGIN}/artigos/${a.slug}/`,
          markdown: `${ORIGIN}/artigos/${a.slug}.md`,
          resumo: a.excerpt,
        }))
      const guideResults = guides
        .filter((g) => `${g.title} ${g.description}`.toLowerCase().includes(q))
        .map((g) => ({
          tipo: 'guia',
          titulo: g.title,
          url: `${ORIGIN}${g.route}/`,
          markdown: `${ORIGIN}${g.route}.md`,
          resumo: g.description,
        }))
      return { total: articleResults.length + guideResults.length, resultados: [...articleResults, ...guideResults] }
    },
  )

  registerTool<{ slug: string }>(
    'ler-artigo',
    'Ler artigo da Toca do Twister',
    'Retorna o texto completo de um artigo da Toca do Twister em Markdown, a partir do slug (ex.: "cheira-mal", "twister-vs-hamster", "doencas-comuns", "primeiros-dias", "limpar-gaiola", "alimentos-toxicos", "custo-brasil", "nao-ter-apenas-um", "apresentar-rato").',
    {
      type: 'object',
      properties: { slug: { type: 'string', description: 'Slug do artigo, como aparece na URL /artigos/{slug}/.' } },
      required: ['slug'],
    },
    async ({ slug }) => {
      const artigo = artigosConfig.find((a) => a.slug === slug)
      if (!artigo) {
        return { erro: `Artigo "${slug}" não encontrado.`, slugsDisponiveis: artigosConfig.map((a) => a.slug) }
      }
      const response = await fetch(`/artigos/${slug}.md`)
      if (!response.ok) return { erro: `Markdown indisponível para "${slug}".`, url: `${ORIGIN}/artigos/${slug}/` }
      return {
        titulo: artigo.title,
        url: `${ORIGIN}/artigos/${slug}/`,
        publicadoEm: artigo.publishedDate,
        markdown: await response.text(),
      }
    },
  )

  registerTool<Record<string, never>>(
    'listar-guias',
    'Listar guias da Toca do Twister',
    'Lista todos os guias e artigos da Toca do Twister com URLs e versões em Markdown. Ponto de partida para descobrir o conteúdo do site.',
    { type: 'object', properties: {} },
    () => ({
      site: 'Toca do Twister',
      descricao: 'Guia completo sobre criação de Ratos Twister no Brasil, baseado em evidências científicas.',
      llmsTxt: `${ORIGIN}/llms.txt`,
      llmsFullTxt: `${ORIGIN}/llms-full.txt`,
      sitemap: `${ORIGIN}/sitemap.xml`,
      guias: guides.map((g) => ({ titulo: g.title, url: `${ORIGIN}${g.route}/`, markdown: `${ORIGIN}${g.route}.md` })),
      artigos: artigosConfig.map((a) => ({ titulo: a.title, url: `${ORIGIN}/artigos/${a.slug}/`, markdown: `${ORIGIN}/artigos/${a.slug}.md` })),
    }),
  )

  registerTool<{ alturaCm: number; larguraCm: number; profundidadeCm: number }>(
    'calcular-gaiola',
    'Calculadora de gaiola para ratos',
    'Calcula quantos ratos Twister cabem em uma gaiola a partir das dimensões em centímetros. Regra: volume mínimo de 0,5 m³ por rato e grupo mínimo de 2 ratos.',
    {
      type: 'object',
      properties: {
        alturaCm: { type: 'number', description: 'Altura da gaiola em centímetros.' },
        larguraCm: { type: 'number', description: 'Largura da gaiola em centímetros.' },
        profundidadeCm: { type: 'number', description: 'Profundidade da gaiola em centímetros.' },
      },
      required: ['alturaCm', 'larguraCm', 'profundidadeCm'],
    },
    ({ alturaCm, larguraCm, profundidadeCm }) => {
      if ([alturaCm, larguraCm, profundidadeCm].some((v) => typeof v !== 'number' || !(v > 0))) {
        return { erro: 'Informe altura, largura e profundidade como números positivos em centímetros.' }
      }
      const volumeM3 = (alturaCm * larguraCm * profundidadeCm) / 1_000_000
      const capacidade = Math.floor(volumeM3 / 0.5)
      return {
        volumeM3: Math.round(volumeM3 * 100) / 100,
        capacidadeMaximaRatos: capacidade,
        volumeMinimoPorRatoM3: 0.5,
        grupoMinimo: 2,
        recomendacao:
          capacidade < 2
            ? 'Gaiola inadequada: não comporta o grupo mínimo de 2 ratos. Escolha uma gaiola maior.'
            : `Gaiola adequada para até ${capacidade} ratos (considere 2 a 4 para um grupo saudável).`,
        fonte: `${ORIGIN}/calculadora/`,
      }
    },
  )
}
