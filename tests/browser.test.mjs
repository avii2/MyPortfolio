import { readFile, access } from 'node:fs/promises'
import { createServer } from 'node:http'
import { resolve, extname, sep } from 'node:path'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { before, after, test } from 'node:test'
import axe from 'axe-core'
import { chromium } from 'playwright'

const dist = resolve('dist')
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.txt': 'text/plain',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg', '.pdf': 'application/pdf',
}
let server
let browser
let origin

before(async () => {
  await access(resolve(dist, 'index.html'))
  server = createServer(async (request, response) => {
    try {
      const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
      const file = resolve(dist, path === '/' ? 'index.html' : `.${path}`)
      if (!file.startsWith(dist + sep)) throw new Error('Outside build directory')
      const data = await readFile(file)
      response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(data)
    } catch {
      response.writeHead(404).end()
    }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  origin = `http://127.0.0.1:${server.address().port}`
  const executablePath = process.env.PORTFOLIO_CHROME
  browser = await chromium.launch(executablePath ? { executablePath } : undefined)
})

after(async () => {
  await browser?.close()
  if (server?.listening) await new Promise((done) => server.close(done))
})

test('plays the initial trace, supports rapid switching, and restores a filtered destination', async () => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 } })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(origin)
  const agent = page.getByRole('region', { name: 'Ask about Anil' })
  await agent.getByText('Running', { exact: true }).waitFor()
  await agent.getByText('Done in 2.2 s', { exact: true }).waitFor()
  assert.equal(await agent.locator('[data-complete="true"]').count(), 3)
  if (process.env.PORTFOLIO_SCREENSHOT) await page.screenshot({ path: process.env.PORTFOLIO_SCREENSHOT })

  await page.getByRole('button', { name: 'Machine learning' }).click()
  assert.equal(await page.locator('#project-grid article').count(), 1)
  await agent.getByRole('button', { name: 'Can he deploy LLMs on-prem?' }).click()
  await agent.getByRole('button', { name: 'Show me his RAG work' }).click()
  await agent.getByRole('link', { name: 'See the Graph RAG engine' }).click()
  await page.waitForFunction(() => document.activeElement?.id === 'graph-rag')
  assert.match(page.url(), /#graph-rag$/u)
  assert.equal(await page.locator('#project-grid article').count(), 8)
  await page.getByRole('link', { name: 'Back to top' }).click()
  await page.waitForURL('**/#top')
  await page.waitForFunction(() => window.scrollY <= 1)
  assert.deepEqual(errors, [])
  await context.close()
})

test('mobile keyboard navigation, theme persistence, reduced motion, and email copy', async () => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 }, reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const page = await context.newPage()
  await page.goto(origin)
  const agent = page.getByRole('region', { name: 'Ask about Anil' })
  await agent.getByText('Done in 2.2 s', { exact: true }).waitFor()
  const replayAnswers = [
    ['Can he deploy LLMs on-prem?', /NVIDIA DGX Spark.*500-query evaluation/u],
    ['Show me his RAG work', /Graph RAG Engine handles entity-level and thematic queries/u],
    ['How strong are his fundamentals?', /ranked AIR 2/u],
  ]
  for (const [question, answer] of replayAnswers) {
    await agent.getByRole('button', { name: question }).click()
    await agent.getByText('Done in 2.2 s', { exact: true }).waitFor()
    await agent.locator('.answer-text > p:not(.text-sizer)').getByText(answer).waitFor()
    assert.equal(await agent.locator('[data-complete="true"]').count(), 3)
  }
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360)
  if (process.env.PORTFOLIO_MOBILE_SCREENSHOT) {
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: process.env.PORTFOLIO_MOBILE_SCREENSHOT, fullPage: true })
  }

  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).waitFor()
  assert.equal(await page.getByRole('navigation').getByRole('link', { name: 'Work' })
    .evaluate((element) => element === document.activeElement), true)
  await page.keyboard.press('Escape')
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  assert.equal(await menu.evaluate((element) => element === document.activeElement), true)
  await menu.click()
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click()
  await page.waitForURL('**/#contact')

  await page.getByRole('button', { name: 'Copy email' }).click()
  await page.getByRole('button', { name: 'Email copied' }).waitFor()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'anilkumar.iitism@gmail.com')
  await page.getByRole('button', { name: 'Use dark theme' }).click()
  await page.reload()
  await page.getByRole('button', { name: 'Use light theme' }).waitFor()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await context.close()
})

test('analyzes both themes against the automated WCAG AA rules', async () => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(origin)
  await page.addScriptTag({ content: axe.source })

  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Use dark theme' }).click()
    const { violations } = await page.evaluate(() => window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    }))
    assert.deepEqual(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), [], theme)
  }
  await context.close()
})

test('fits intermediate viewport widths with stable space for the headline phrases', async () => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(origin)

  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    const shifts = await page.locator('.typing').evaluate((line) => {
      const action = document.querySelector('.hero-actions')
      const displayed = line.lastElementChild.firstChild
      const initial = displayed.textContent
      const initialTop = action.getBoundingClientRect().top
      const differences = [...line.querySelectorAll('.text-sizer')].map((sizer) => {
        displayed.textContent = sizer.textContent
        return action.getBoundingClientRect().top - initialTop
      })
      displayed.textContent = initial
      return differences
    })
    assert.ok(shifts.every((shift) => shift === 0), `headline shifted the CTA at ${width}px: ${shifts}`)
  }
  await context.close()
})

test('serves discoverable portfolio content and required files without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto(origin)
  await page.getByRole('heading', { name: 'Knowledge Graph RAG Engine' }).waitFor()
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const backToTop = navigation.getByRole('link', { name: 'Back to top' })
  assert.equal(await backToTop.getAttribute('href'), '#top')
  assert.equal(await navigation.getByRole('link', { name: 'Work', exact: true }).count(), 1)
  await page.locator('#now').getByText(/60% of ISO 9001 and DPDP compliance tasks/u).waitFor()
  await page.locator('#experience').getByText('Mar 2026–now', { exact: true }).waitFor()
  await page.locator('#proof').getByText('TCS CodeVita Season 12', { exact: true }).waitFor()
  assert.equal(await page.locator('a[href^="tel:"]').count(), 0)
  const portrait = page.getByRole('img', { name: 'Anil Kumar', exact: true })
  const portraitSrc = await portrait.evaluate(async (img) => {
    await img.decode()
    return img.currentSrc
  })
  assert.equal(await backToTop.locator('img').evaluate(async (img) => {
    await img.decode()
    return img.currentSrc
  }), portraitSrc)
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  assert.equal(new URL(portraitSrc).pathname, new URL(schema.image).pathname)
  const resumeLinks = page.getByRole('link', { name: 'Resume', exact: true })
  assert.equal(await resumeLinks.count(), 2)
  const resumePath = '/Anil-Kumar-AI-ML-Engineer.pdf'
  for (const link of await resumeLinks.all()) {
    assert.equal(await link.getAttribute('href'), resumePath)
    assert.notEqual(await link.getAttribute('download'), null)
  }
  const pdf = await page.request.get(origin + resumePath)
  assert.equal((await pdf.body()).subarray(0, 5).toString(), '%PDF-')
  const image = await page.request.get(`${origin}/media/og-anil.jpg`)
  assert.equal((await image.body()).readUInt16BE(0), 0xffd8)
  const summary = await page.request.get(`${origin}/llms.txt`)
  const summaryText = await summary.text()
  assert.match(summaryText, /^# Anil Kumar/u)
  assert.match(summaryText, /\[Resume PDF\]/u)
  const robots = await page.request.get(`${origin}/robots.txt`)
  assert.match(await robots.text(), /^User-agent: \*/u)
  const mediaLinks = await page.locator('#proof a[href^="/media/"]').evaluateAll((links) =>
    [...new Set(links.map((link) => link.getAttribute('href')))])
  for (const href of mediaLinks) assert.equal((await page.request.get(origin + href)).status(), 200, href)

  const projectLinks = await page.getByRole('region', { name: 'Selected work' })
    .locator('a[href^="/media/projects/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')))
  assert.equal(projectLinks.length, 3)
  for (const href of projectLinks) {
    const asset = await page.request.get(origin + href)
    assert.equal(asset.status(), 200, href)
    assert.equal(asset.headers()['content-type'], 'image/webp')
  }
  await context.close()
})
