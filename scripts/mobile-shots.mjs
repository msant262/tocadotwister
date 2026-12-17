// Screenshots de QA mobile (375×812 @2x) das páginas e interações-chave.
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const OUT = process.env.MOBILE_QA_DIR || '/private/var/folders/l7/dyt7thhj4pg76lt_jf00jg5h0000gn/T/opencode/mobile-qa'
const BASE = process.env.QA_BASE_URL || 'http://localhost:5173'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 375, height: 812 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})

const routes = ['/', '/basico', '/habitacao', '/artigos/frutas-seguras', '/quiz', '/calculadora', '/alimentos', '/artigos', '/checklist']
for (const route of routes) {
  const name = route === '/' ? 'home' : route.replaceAll('/', '-').slice(1)
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1400)
  await page.screenshot({ path: path.join(OUT, `${name}-top.png`) })
  await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: true })
  console.log(`✓ ${route}`)
}

// Sumário sticky em scroll
await page.goto(`${BASE}/basico`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.evaluate(() => document.getElementById('custos')?.scrollIntoView())
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'basico-toc-sticky.png') })
console.log('✓ sumário em scroll')

// Tabela larga em scroll horizontal
await page.goto(`${BASE}/habitacao`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.evaluate(() => document.getElementById('substratos')?.scrollIntoView())
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'habitacao-tabela.png') })
console.log('✓ tabela larga')

// Gaveta do menu
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.click('.header-menu-toggle')
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'menu-gaveta.png') })
console.log('✓ gaveta')

// Quiz: primeira pergunta respondida
await page.goto(`${BASE}/quiz`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.click('.quiz-option:nth-child(2)')
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(OUT, 'quiz-respondida.png') })
console.log('✓ quiz respondida')

await browser.close()
console.log(`Screenshots em ${OUT}`)
