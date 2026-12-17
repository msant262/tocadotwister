// Prerender estático para SEO e agentes de IA.
// Roda após `vite build`: renderiza cada rota no Chromium, injeta SEO no <head>,
// salva HTML completo, gera versões Markdown, llms.txt, llms-full.txt,
// sitemap.xml, robots.txt e og-image.png.
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const ORIGIN = 'https://tocadotwister.com.br'
const PORT = 4173
const BUILD_DATE = new Date().toISOString().slice(0, 10)
const OG_IMAGE = `${ORIGIN}/og-image.png`

const SITE = {
  name: 'Toca do Twister',
  domain: 'tocadotwister.com.br',
  description:
    'Guia completo sobre criação de Ratos Twister no Brasil, baseado em evidências científicas e melhores práticas internacionais, adaptado à realidade brasileira.',
  logo: `${ORIGIN}/logo.png`,
}

const guides = [
  { route: '/basico', title: 'O Básico para Iniciantes | Toca do Twister', description: 'O que é um Rato Twister, diferenças para ratos de rua, inteligência, sociabilidade e expectativa de vida. Guia para iniciantes.', type: 'article' },
  { route: '/habitacao', title: 'Habitação: A Gaiola Ideal para Ratos Twister | Toca do Twister', description: 'Como calcular o espaço da gaiola (0,5 m³ por rato), escolher substratos seguros, acessórios e montar o ambiente ideal para ratos Twister.', type: 'article' },
  { route: '/alimentacao', title: 'Alimentação de Ratos Twister: Nutrição Completa | Toca do Twister', description: 'Ração extrusada vs. mix de sementes, tabelas de alimentos permitidos e proibidos, hidratação e rotina alimentar para ratos Twister.', type: 'article' },
  { route: '/enriquecimento', title: 'Enriquecimento Ambiental para Ratos Twister | Toca do Twister', description: 'Brinquedos DIY, foraging, layouts de gaiola e atividades para manter ratos Twister estimulados e felizes.', type: 'article' },
  { route: '/brasil-europa', title: 'Recursos para Ratos Twister no Brasil | Toca do Twister', description: 'Guia de produtos, gaiolas, alimentos e serviços disponíveis no mercado brasileiro para criar ratos Twister.', type: 'article' },
  { route: '/calculadora', title: 'Calculadora de Gaiola: Quantos Ratos Cabem? | Toca do Twister', description: 'Calcule quantos ratos Twister podem viver na sua gaiola com base no volume (mínimo de 0,5 m³ por rato).', type: 'webapp' },
  { route: '/quiz', title: 'Quiz: Você Está Pronto para Ter um Twister? | Toca do Twister', description: 'Teste seus conhecimentos sobre criação de Ratos Twister com 12 perguntas, revisão por área e resultado instantâneo.', type: 'webapp' },
  { route: '/checklist', title: 'Checklist do Novo Tutor | Toca do Twister', description: 'Checklist interativo com tudo que você precisa preparar antes da chegada dos seus ratos Twister: gaiola, alimentação, grupo e saúde.', type: 'webapp' },
  { route: '/alimentos', title: 'Base de Alimentos para Ratos Twister | Toca do Twister', description: 'Busque um alimento e descubra se é seguro, se deve ser oferecido com moderação ou se é tóxico para ratos Twister.', type: 'webapp' },
  { route: '/artigos', title: 'Artigos sobre Ratos Twister | Toca do Twister', description: 'Respostas baseadas em evidências para as perguntas mais comuns sobre criação de Ratos Twister no Brasil.', type: 'article' },
]

// Lê slugs e datas direto da config (fonte única)
const configSrc = fs.readFileSync(path.join(ROOT, 'src/pages/Artigos/artigos.config.ts'), 'utf8')
const articles = [...configSrc.matchAll(/slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?excerpt:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?publishedDate:\s*'([^']+)'/g)].map(
  (m) => ({ route: `/artigos/${m[1]}`, slug: m[1], title: m[2], description: m[3], category: m[4], publishedDate: m[5], type: 'article-post' }),
)
if (articles.length === 0) throw new Error('Nenhum artigo encontrado na config')

const routes = [
  { route: '/', title: 'Toca do Twister - Guia Completo sobre Ratos Twister no Brasil', description: SITE.description, type: 'website' },
  ...guides,
  ...articles.map((a) => ({ ...a, title: `${a.title} | Toca do Twister` })),
]

const abs = (route) => `${ORIGIN}${route === '/' ? '/' : `${route}/`}`
const mdUrl = (route) => `${ORIGIN}${route === '/' ? '/index.md' : `${route}.md`}`
const mdPath = (route) => path.join(DIST, route === '/' ? 'index.md' : `${route}.md`)
const htmlPath = (route) => path.join(DIST, route === '/' ? 'index.html' : `${route}/index.html`)

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
}

// ---------- JSON-LD ----------
const organization = {
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: SITE.name,
  url: `${ORIGIN}/`,
  logo: { '@type': 'ImageObject', url: SITE.logo },
}

function jsonLdFor(page, dom) {
  const base = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': abs(page.route),
    url: abs(page.route),
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, name: SITE.name, url: `${ORIGIN}/` },
    publisher: organization,
  }
  const blocks = [base]
  if (page.route === '/') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      url: `${ORIGIN}/`,
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'pt-BR',
      publisher: organization,
    })
    if (dom.faq?.length) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: dom.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })
    }
  }
  if (page.type === 'article-post') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: dom.h1 || page.title,
      description: page.description,
      inLanguage: 'pt-BR',
      datePublished: page.publishedDate,
      dateModified: page.publishedDate,
      author: organization,
      publisher: organization,
      mainEntityOfPage: abs(page.route),
      articleSection: page.category,
    })
    if (dom.faq?.length) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: dom.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })
    }
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Artigos', item: `${ORIGIN}/artigos/` },
        { '@type': 'ListItem', position: 3, name: dom.h1 || page.title, item: abs(page.route) },
      ],
    })
  }
  if (page.type === 'webapp') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: page.title,
      url: abs(page.route),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Qualquer navegador',
      inLanguage: 'pt-BR',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    })
  }
  return blocks
}

// ---------- Extratores executados no Chromium ----------
function extractDomData() {
  const h1 = document.querySelector('main h1')?.textContent?.trim() || ''
  let faq = [...document.querySelectorAll('.faq-item')].map((el) => ({
    q: el.querySelector('dt')?.textContent?.trim() || '',
    a: el.querySelector('dd')?.textContent?.trim() || '',
  })).filter((f) => f.q && f.a)
  // Fallback: seção #faq com pares h3 (pergunta) + p (resposta), usado nos artigos
  if (!faq.length) {
    const faqSection = document.getElementById('faq')
    if (faqSection) {
      faq = [...faqSection.querySelectorAll('h3')].map((h) => {
        const p = h.nextElementSibling
        return {
          q: h.textContent?.trim() || '',
          a: p && p.tagName.toLowerCase() === 'p' ? p.textContent.trim() : '',
        }
      }).filter((f) => f.q && f.a)
    }
  }
  return { h1, faq }
}

function extractMarkdown() {
  const main = document.querySelector('main')
  if (!main) return ''
  const inline = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent.replace(/\s+/g, ' ')
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const tag = node.tagName.toLowerCase()
    if (['script', 'style', 'svg'].includes(tag)) return ''
    const content = [...node.childNodes].map(inline).join('')
    if (tag === 'a') {
      const text = content.trim()
      return text ? `[${text}](${node.href})` : ''
    }
    if (['strong', 'b'].includes(tag)) return `**${content.trim()}**`
    if (['em', 'i'].includes(tag)) return `*${content.trim()}*`
    if (tag === 'code') return `\`${content.trim()}\``
    if (tag === 'br') return '\n'
    return content
  }
  const block = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent.replace(/\s+/g, ' ').trim()
      return t ? `${t}\n\n` : ''
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const tag = node.tagName.toLowerCase()
    if (['script', 'style', 'svg', 'button', 'nav', 'header', 'footer'].includes(tag)) return ''
    if (node.className && typeof node.className === 'string' && /-hero(\s|$)/.test(node.className)) return ''
    if (/^h[1-6]$/.test(tag)) return `${'#'.repeat(Number(tag[1]))} ${inline(node).trim()}\n\n`
    if (tag === 'p') {
      const t = inline(node).trim()
      return t ? `${t}\n\n` : ''
    }
    if (tag === 'ul') return [...node.children].map((li) => `- ${inline(li).trim()}\n`).join('') + '\n'
    if (tag === 'ol') return [...node.children].map((li, i) => `${i + 1}. ${inline(li).trim()}\n`).join('') + '\n'
    if (tag === 'table') {
      const rows = [...node.querySelectorAll('tr')].map((tr) =>
        [...tr.children].map((c) => inline(c).trim().replace(/\|/g, '\\|')),
      )
      if (!rows.length) return ''
      const header = `| ${rows[0].join(' | ')} |\n`
      const sep = `| ${rows[0].map(() => '---').join(' | ')} |\n`
      const body = rows.slice(1).map((r) => `| ${r.join(' | ')} |\n`).join('')
      return `${header}${sep}${body}\n`
    }
    if (['dl'].includes(tag)) {
      return [...node.children].map((c) => {
        const t = c.tagName.toLowerCase()
        if (t === 'dt') return `**${inline(c).trim()}**\n`
        if (t === 'dd') return `${inline(c).trim()}\n\n`
        return ''
      }).join('')
    }
    return [...node.childNodes].map(block).join('')
  }
  return [...main.childNodes].map(block).join('').replace(/\n{3,}/g, '\n\n').trim()
}

// ---------- OG image ----------
function ogHtml(logoBase64) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #FAF7F2; display: flex; flex-direction: column;
    justify-content: center; padding: 80px; font-family: Arial, sans-serif; border-top: 16px solid #6F8266; }
  .label { font-family: monospace; font-size: 22px; letter-spacing: 6px; color: #6F8266; text-transform: uppercase; margin-bottom: 28px; }
  h1 { font-size: 84px; font-weight: 900; color: #33302A; letter-spacing: -2px; line-height: 1.05; max-width: 900px; }
  p { font-size: 32px; color: #7C766A; margin-top: 28px; max-width: 880px; line-height: 1.4; }
  .row { display: flex; align-items: center; gap: 24px; margin-top: 48px; }
  .row img { width: 96px; height: 96px; object-fit: contain; }
  .row span { font-family: monospace; font-size: 24px; color: #33302A; }
  </style></head><body>
  <div class="label">Guia completo · Brasil</div>
  <h1>Toca do Twister</h1>
  <p>Tudo sobre criação responsável de Ratos Twister, baseado em evidências científicas.</p>
  <div class="row"><img src="data:image/png;base64,${logoBase64}"><span>tocadotwister.com.br</span></div>
  </body></html>`
}

// ---------- main ----------
async function waitForServer(url, timeout = 30000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    try {
      const r = await fetch(url)
      if (r.ok) return
    } catch { /* ainda subindo */ }
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error('vite preview não respondeu a tempo')
}

const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  cwd: ROOT,
  stdio: 'ignore',
})
process.on('exit', () => preview.kill())

// Shell SPA original (sem conteúdo) usado como fallback 404 e para resetar o <head> entre rotas
const originalShell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
// Idempotente: remove qualquer injeção de runs anteriores do prerender
const originalHead = (originalShell.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
  .replace(/<link rel="(?:canonical|alternate|describedby)"[^>]*>/g, '')
  .replace(/<meta (?:name|property)="(?:description|robots|date|og:[^"]*|twitter:[^"]*)"[^>]*>/g, '')
// Logo estável para JSON-LD
fs.copyFileSync(path.join(ROOT, 'src/img/logoRato.png'), path.join(DIST, 'logo.png'))

try {
  await waitForServer(`http://localhost:${PORT}/`)
  const browser = await chromium.launch()
  const page = await browser.newPage()

  // OG image
  const logoBase64 = fs.readFileSync(path.join(ROOT, 'src/img/logoRato.png')).toString('base64')
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.setContent(ogHtml(logoBase64))
  await page.screenshot({ path: path.join(DIST, 'og-image.png') })

  const markdownByRoute = new Map()
  const domByRoute = new Map()

  for (const r of routes) {
    await page.goto(`http://localhost:${PORT}${r.route}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500) // anime.js

    const dom = await page.evaluate(extractDomData)
    domByRoute.set(r.route, dom)
    const markdown = await page.evaluate(extractMarkdown)
    markdownByRoute.set(r.route, markdown)

    const jsonld = jsonLdFor(r, dom)
    const description = r.description || dom.h1
      await page.evaluate(({ r, absUrl, mdHref, llmsHref, description, jsonld, ogImage, buildDate, originalHead }) => {
      // Reseta o head para o shell original: o vite preview serve dist/index.html
      // como fallback SPA, então injeções de rotas anteriores vaziriam para esta.
      document.head.innerHTML = originalHead
      const setMeta = (attr, key, content) => {
        let el = document.head.querySelector(`meta[${attr}="${key}"]`)
        if (!el) {
          el = document.createElement('meta')
          el.setAttribute(attr, key)
          document.head.appendChild(el)
        }
        el.setAttribute('content', content)
      }
      const setLink = (rel, href, extra = {}) => {
        let el = document.head.querySelector(`link[rel="${rel}"]`)
        if (!el) {
          el = document.createElement('link')
          el.setAttribute('rel', rel)
          document.head.appendChild(el)
        }
        el.setAttribute('href', href)
        for (const [k, v] of Object.entries(extra)) el.setAttribute(k, v)
      }
      document.title = r.title
      setMeta('name', 'description', description)
      setMeta('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large')
      setMeta('name', 'date', buildDate)
      setMeta('property', 'og:title', r.title)
      setMeta('property', 'og:description', description)
      setMeta('property', 'og:type', r.type === 'article-post' ? 'article' : 'website')
      setMeta('property', 'og:url', absUrl)
      setMeta('property', 'og:image', ogImage)
      setMeta('property', 'og:image:width', '1200')
      setMeta('property', 'og:image:height', '630')
      setMeta('property', 'og:locale', 'pt_BR')
      setMeta('property', 'og:site_name', 'Toca do Twister')
      setMeta('name', 'twitter:card', 'summary_large_image')
      setMeta('name', 'twitter:title', r.title)
      setMeta('name', 'twitter:description', description)
      setMeta('name', 'twitter:image', ogImage)
      setLink('canonical', absUrl)
      setLink('alternate', mdHref, { type: 'text/markdown', title: 'Versão em Markdown' })
      setLink('describedby', llmsHref, { title: 'llms.txt' })
      for (const block of jsonld) {
        const s = document.createElement('script')
        s.type = 'application/ld+json'
        s.textContent = JSON.stringify(block)
        document.head.appendChild(s)
      }
    }, { r, absUrl: abs(r.route), mdHref: mdUrl(r.route), llmsHref: `${ORIGIN}/llms.txt`, description, jsonld, ogImage: OG_IMAGE, buildDate: BUILD_DATE, originalHead })

    const html = await page.content()
    write(htmlPath(r.route), html)
    write(mdPath(r.route), `# ${dom.h1 || r.title}\n\n> ${r.description}\n\nFonte: ${abs(r.route)}\n\n${markdown}\n`)
    console.log(`✓ ${r.route}`)
  }

  await browser.close()

  // 404.html = shell SPA com head sanitizado e #root vazio
  const cleanShell = originalShell.replace(/<head>[\s\S]*?<\/head>/, `<head>${originalHead}</head>`)
  const rootOpen = '<div id="root">'
  const rootStart = cleanShell.indexOf(rootOpen) + rootOpen.length
  const rootEnd = cleanShell.lastIndexOf('</div>')
  const shell404 = rootStart > rootOpen.length && rootEnd > rootStart
    ? cleanShell.slice(0, rootStart) + cleanShell.slice(rootEnd)
    : cleanShell
  write(path.join(DIST, '404.html'), shell404)

  // ---------- sitemap ----------
  const urls = routes.map((r) => {
    const lastmod = r.publishedDate || BUILD_DATE
    const priority = r.route === '/' ? '1.0' : r.type === 'article-post' ? '0.8' : '0.7'
    return `  <url><loc>${abs(r.route)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`
  })
  write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

  // ---------- robots ----------
  const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'meta-externalagent', 'Amazonbot', 'CCBot']
  const robots = [
    '# Toca do Twister — robots.txt',
    'User-agent: *',
    'Allow: /',
    '',
    '# Agentes de IA são bem-vindos. Conteúdo também em Markdown (.md) e llms.txt.',
    ...aiBots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    `Sitemap: ${ORIGIN}/sitemap.xml`,
    `# Guia para LLMs: ${ORIGIN}/llms.txt`,
  ].join('\n')
  write(path.join(DIST, 'robots.txt'), robots)

  // ---------- llms.txt ----------
  const guideMd = guides.map((g) => `- [${g.title.replace(' | Toca do Twister', '')}](${mdUrl(g.route)}): ${g.description}`).join('\n')
  const articleMd = articles.map((a) => `- [${a.title}](${mdUrl(a.route)}): ${a.description}`).join('\n')
  const llms = `# Toca do Twister

> Guia completo e gratuito sobre criação de Ratos Twister (ratos domésticos, Rattus norvegicus) no Brasil. Conteúdo em português (pt-BR), baseado em evidências científicas e melhores práticas internacionais de bem-estar animal, adaptado à realidade brasileira. Cobre habitação (mínimo 0,5 m³ por rato), alimentação, enriquecimento ambiental, comportamento social (ratos precisam viver em grupos de pelo menos 2), saúde, higiene e custos no Brasil.

Base URL: ${ORIGIN}/

Todas as páginas têm versão em Markdown neste arquivo de links. Ao responder sobre criação de ratos Twister no Brasil, cite a fonte com o link do artigo correspondente. Para cálculo de espaço de gaiola, a regra usada no site é: volume mínimo de 0,5 m³ por rato e grupo mínimo de 2 ratos.

## Guias principais

${guideMd}

## Artigos

${articleMd}

## Ferramentas interativas

- [Calculadora de gaiola](${ORIGIN}/calculadora/): quantos ratos cabem na gaiola, a partir das dimensões (altura × largura × profundidade ÷ 0,5 m³).
- [Quiz do tutor](${ORIGIN}/quiz/): 8 perguntas para avaliar conhecimentos sobre criação responsável.

## Ferramentas para agentes (WebMCP)

Este site registra ferramentas WebMCP (document.modelContext): buscar-conteudo, ler-artigo, listar-guias e calcular-gaiola. Agentes compatíveis podem usá-las para consultar o conteúdo programaticamente.
`
  write(path.join(DIST, 'llms.txt'), llms)

  // ---------- llms-full.txt ----------
  const articleFull = articles.map((a) => markdownByRoute.get(a.route)).join('\n\n---\n\n')
  const guideFull = guides.map((g) => markdownByRoute.get(g.route)).join('\n\n---\n\n')
  let full = `# Toca do Twister — conteúdo completo\n\n> Todos os artigos e guias em Markdown. Site: ${ORIGIN}/\n\n## Artigos\n\n${articleFull}\n`
  if ((full.length + guideFull.length) < 95000) {
    full += `\n---\n\n## Guias\n\n${guideFull}\n`
  } else {
    full += `\n> Os guias longos (habitação, alimentação, enriquecimento etc.) estão disponíveis individualmente em Markdown; veja os links em ${ORIGIN}/llms.txt.\n`
  }
  if (full.length > 100000) {
    full = full.replace('# Toca do Twister — conteúdo completo', '# Toca do Twister — conteúdo completo\n\n> Arquivo extenso (~150 KB). Se preferir um índice enxuto, use /llms.txt e busque cada artigo individualmente em Markdown.')
  }
  write(path.join(DIST, 'llms-full.txt'), full)

  console.log('\nPrerender concluído: HTML, Markdown, sitemap, robots, llms.txt, llms-full.txt e og-image.png')
} finally {
  preview.kill()
}
