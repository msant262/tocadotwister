// Configuração centralizada de artigos
// Para adicionar um novo artigo, basta adicionar uma entrada aqui!

export interface ArtigoConfig {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  publishedDate?: string
  featured?: boolean
}

export const artigosConfig: ArtigoConfig[] = [
  {
    slug: 'cheira-mal',
    title: 'Rato Twister cheira mal? Como evitar odores na gaiola',
    excerpt: 'Aprenda como manter uma gaiola praticamente sem odores desagradáveis com os cuidados adequados. Guia completo com dicas práticas e produtos recomendados.',
    category: 'Cuidados Básicos',
    readTime: '8 min',
    publishedDate: '2025-12-20',
    featured: true,
  },
  {
    slug: 'nao-ter-apenas-um',
    title: 'Por que não posso ter apenas um rato Twister?',
    excerpt: 'Entenda a regra de ouro: ratos são animais de colônia e nunca devem ser mantidos sozinhos. Descubra por quê e como garantir o bem-estar dos seus ratos.',
    category: 'Comportamento',
    readTime: '7 min',
    publishedDate: '2025-12-28',
    featured: true,
  },
  {
    slug: 'alimentos-toxicos',
    title: 'Lista completa de alimentos tóxicos para ratos',
    excerpt: 'Conheça todos os alimentos que você deve evitar para manter seus Twisters seguros e saudáveis. Inclui explicações sobre por que são perigosos.',
    category: 'Alimentação',
    readTime: '8 min',
    publishedDate: '2026-01-06',
    featured: true,
  },
  {
    slug: 'custo-brasil',
    title: 'Quanto custa ter um rato Twister no Brasil?',
    excerpt: 'Tabela completa de gastos iniciais, mensais e ocasionais para planejar financeiramente. Inclui dicas de economia e alternativas brasileiras.',
    category: 'Guia Financeiro',
    readTime: '6 min',
    publishedDate: '2026-01-14',
    featured: false,
  },
  {
    slug: 'apresentar-rato',
    title: 'Como apresentar um rato novo para o grupo',
    excerpt: 'Guia passo a passo para introduzir um novo rato ao grupo existente de forma segura. Métodos testados e dicas para evitar conflitos.',
    category: 'Comportamento',
    readTime: '10 min',
    publishedDate: '2026-01-22',
    featured: false,
  },
  {
    slug: 'twister-vs-hamster',
    title: 'Rato Twister vs. Hamster: diferenças e qual pet combina com você',
    excerpt: 'Comparação completa: sociabilidade, expectativa de vida, gaiola, custos e temperamento. Descubra qual pequeno roedor é a melhor escolha para o seu estilo de vida.',
    category: 'Comparação',
    readTime: '8 min',
    publishedDate: '2026-12-17',
    featured: true,
  },
  {
    slug: 'doencas-comuns',
    title: 'Doenças comuns em Ratos Twister: sinais, prevenção e quando ir ao veterinário',
    excerpt: 'Reconheça os sinais das doenças mais comuns em ratos domésticos, saiba como preveni-las e entenda quando é hora de procurar um veterinário de animais exóticos.',
    category: 'Saúde',
    readTime: '10 min',
    publishedDate: '2026-12-17',
    featured: true,
  },
  {
    slug: 'primeiros-dias',
    title: 'Primeiros dias com seu Rato Twister: checklist completo do novo tutor',
    excerpt: 'O que preparar antes da chegada, como agir no primeiro dia e nas primeiras semanas, e os erros mais comuns do tutor iniciante. Checklist completo para começar certo.',
    category: 'Cuidados Básicos',
    readTime: '8 min',
    publishedDate: '2026-12-17',
    featured: false,
  },
  {
    slug: 'limpar-gaiola',
    title: 'Como limpar a gaiola de ratos Twister: rotina, frequência e produtos seguros',
    excerpt: 'Rotina de limpeza diária, semanal e mensal, produtos seguros e proibidos, e o passo a passo para manter a gaiola limpa sem estressar seus ratos.',
    category: 'Higiene',
    readTime: '7 min',
    publishedDate: '2026-12-17',
    featured: false,
  },
  {
    slug: 'para-criancas',
    title: 'Rato Twister para crianças: prós, contras e regras de segurança',
    excerpt: 'Ratos podem ser ótimos pets para famílias, mas exigem responsabilidade adulta. Prós, contras, regras de manuseio seguro e orientação por faixa etária.',
    category: 'Família',
    readTime: '7 min',
    publishedDate: '2026-12-17',
    featured: true,
  },
  {
    slug: 'frutas-seguras',
    title: 'Frutas seguras para ratos Twister: tabela do que pode e do que evitar',
    excerpt: 'Tabela completa de frutas permitidas e proibidas, preparo correto, frequência ideal e como usar frutas como enriquecimento e recompensa de treino.',
    category: 'Alimentação',
    readTime: '7 min',
    publishedDate: '2026-12-17',
    featured: true,
  },
  {
    slug: 'rato-idoso',
    title: 'Rato Twister idoso: cuidados, adaptações e qualidade de vida',
    excerpt: 'Sinais de envelhecimento, adaptações na gaiola, alimentação, saúde preventiva e conforto emocional para garantir uma velhice tranquila.',
    category: 'Cuidados avançados',
    readTime: '8 min',
    publishedDate: '2026-12-17',
    featured: false,
  },
  {
    slug: 'macho-ou-femea',
    title: 'Rato Twister macho ou fêmea: diferenças de temperamento, tamanho e cuidados',
    excerpt: 'Tabela comparativa de temperamento, energia, cheiro e saúde entre machos e fêmeas — e por que a personalidade individual importa mais que o sexo.',
    category: 'Comportamento',
    readTime: '7 min',
    publishedDate: '2026-12-17',
    featured: false,
  },
]

// Função helper para obter artigo por slug
export const getArtigoBySlug = (slug: string): ArtigoConfig | undefined => {
  return artigosConfig.find(artigo => artigo.slug === slug)
}

// Função helper para obter artigos por categoria
export const getArtigosByCategory = (category: string): ArtigoConfig[] => {
  return artigosConfig.filter(artigo => artigo.category === category)
}

// Função helper para obter artigos em destaque
export const getFeaturedArtigos = (): ArtigoConfig[] => {
  return artigosConfig.filter(artigo => artigo.featured)
}

// Função helper para obter todas as categorias únicas
export const getCategories = (): string[] => {
  const categories = artigosConfig.map(artigo => artigo.category)
  return Array.from(new Set(categories)).sort()
}

