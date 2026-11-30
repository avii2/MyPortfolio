import type { content as portfolio } from './content.ts'

type Content = typeof portfolio

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char)
}

export function renderHead({ person, seo }: Content) {
  const url = new URL('/', seo.url).href
  const image = new URL(seo.image, url).href
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: seo.description,
    url,
    email: `mailto:${person.email}`,
    image: new URL(person.portrait, url).href,
    sameAs: person.social.map(({ href }) => href),
    worksFor: { '@type': 'Organization', name: person.company },
    alumniOf: person.alumni.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    knowsAbout: person.specialties,
  }

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}">`,
    `<meta name="author" content="${escapeHtml(person.name)}">`,
    '<meta name="theme-color" content="#f5f7fc">',
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    '<link rel="icon" href="/media/ak.png" type="image/png">',
    '<link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="alternate" type="text/markdown" href="/llms.txt">',
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}">`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(seo.imageAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}

export function renderAgentSummary({ person, seo, work, experience, approach, proof, now, hero, ui, console: agent }: Content) {
  const absolute = (path: string) => new URL(path, seo.url).href
  const projectLine = (title: string, description: string, link: { href: string; label: string }, outcome?: string) =>
    `- **${title}** — ${description}${outcome ? ` ${outcome}` : ''} [${link.label}](${absolute(link.href)})`
  return [
    `# ${person.name}`,
    `> ${person.role} at ${person.company}, based in ${person.location}. ${hero.summary}`,
    '## Current work',
    ...now.notes.map(({ title, description }) => `- **${title}**: ${description}`),
    '## Experience',
    ...experience.roles.map(({ title, organization, date, description }) => `- **${title}**, ${organization} (${date}): ${description}`),
    '## Selected projects',
    ...work.projects.map(({ title, description, link, outcome }) => projectLine(title, description, link, outcome)),
    '## More builds',
    ...work.more.map(({ title, description, link }) => projectLine(title, description, link)),
    '## Approach',
    ...approach.stages.map(({ title, description }) => `- **${title}**: ${description}`),
    ...proof.panels.flatMap(({ title, items }) => [
      `## ${title}`,
      ...items.map(({ label, detail, href }) => {
        const name = href ? `[${label}](${absolute(href)})` : label
        return `- ${name}${detail ? ` — ${detail}` : ''}`
      }),
    ]),
    '## Links',
    `- [Portfolio](${absolute('/')})`,
    `- [${ui.resume} PDF](${absolute(person.resume)})`,
    ...person.social.map(({ label, href }) => `- [${label}](${href})`),
    `- [Email](mailto:${person.email})`,
    `> ${agent.title} is a scripted, browser-local replay of portfolio content.`,
  ].join('\n\n') + '\n'
}
