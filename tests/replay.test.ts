import test from 'node:test'
import assert from 'node:assert/strict'
import { content } from '../src/content.ts'
import { renderAgentSummary, renderHead } from '../src/metadata.ts'
import { runReplay, scriptedAgent } from '../src/replay.ts'

for (const replay of content.console.replays) {
  test(`replay ${replay.id} completes each trace step before the answer`, async () => {
    const result = await scriptedAgent(replay, new AbortController().signal)
    const { frames, duration, words } = runReplay(result)
    assert.equal(words.join(''), replay.answer)
    assert.equal(duration, 2200)
    assert.equal(frames[0].at, 0)
    assert.ok(frames.every((frame, index) => index === 0 || frame.at > frames[index - 1].at))

    replay.steps.forEach(({ ms }, index) => {
      const started = frames.find((frame) => frame.started === index + 1)
      const completed = frames.find((frame) => frame.completed === index + 1)
      assert.ok(started && completed)
      assert.equal(completed.at - started.at, ms)
    })
    assert.ok(frames.filter((frame) => frame.words > 0).every((frame) => frame.completed === replay.steps.length))
    assert.deepEqual(frames.at(-1), {
      at: duration, phase: 'done', started: replay.steps.length, completed: replay.steps.length, words: words.length,
    })
  })
}

test('navigation and replay destinations refer to existing sections or projects', () => {
  const ids = new Set<string>([...content.nav.map(({ id }) => id), 'now', ...content.work.projects.map(({ id }) => id)])
  assert.equal(ids.size, content.nav.length + content.work.projects.length + 1)
  for (const { destination } of content.console.replays) assert.ok(ids.has(destination))
})

test('agent summary and SEO share public identity and static media', () => {
  const summary = renderAgentSummary(content)
  assert.ok(summary.startsWith(`# ${content.person.name}\n`))
  assert.ok(summary.includes(content.person.email))
  for (const { title, link } of [...content.work.projects, ...content.work.more]) {
    assert.ok(summary.includes(title))
    assert.ok(summary.includes(`[${link.label}](${new URL(link.href, content.seo.url).href})`))
  }

  const head = renderHead(content)
  const schemaMatch = head.match(/<script type="application\/ld\+json">(.+)<\/script>/u)
  assert.ok(schemaMatch)
  const schema = JSON.parse(schemaMatch[1])
  assert.equal(schema['@type'], 'Person')
  assert.equal(schema.name, content.person.name)
  assert.equal(schema.email, `mailto:${content.person.email}`)
  assert.match(head, /property="og:image" content="https:\/\//u)
  assert.equal('telephone' in schema, false)
})
