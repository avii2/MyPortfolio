import { useEffect, useRef, useState } from 'react'
import { Github } from 'lucide-react'
import { content } from '../content.ts'
import type { Destination } from '../content.ts'
import { useInView, useReducedMotion } from '../hooks.ts'
import AgentConsole from './AgentConsole.tsx'

const { hero, person } = content

function TypedPhrase({ active }: { active: boolean }) {
  const reduced = useReducedMotion()
  const [typing, setTyping] = useState({ phrase: 0, length: hero.phrases[0].length as number, deleting: false })
  const phrase = hero.phrases[typing.phrase]

  useEffect(() => {
    if (!active || reduced) return

    let next = typing
    let delay = 52
    if (typing.deleting) {
      delay = 29
      next = { ...typing, length: typing.length - 1 }
      if (typing.length === 0) {
        next = { phrase: (typing.phrase + 1) % hero.phrases.length, length: 0, deleting: false }
        delay = 220
      }
    } else if (typing.length === phrase.length) {
      next = { ...typing, deleting: true }
      delay = 3500
    } else {
      next = { ...typing, length: typing.length + 1 }
    }
    const timer = setTimeout(() => setTyping(next), delay)
    return () => clearTimeout(timer)
  }, [typing, active, reduced, phrase.length])

  return (
    <span className="typing" aria-hidden="true">
      {hero.phrases.map((item) => <span key={item} className="text-sizer">{item}<i className="caret" /></span>)}
      <span>{reduced ? hero.phrases[0] : phrase.slice(0, typing.length)}<i className="caret" /></span>
    </span>
  )
}

export default function Hero({ onJump }: { onJump: (destination: Destination) => void }) {
  const intro = useRef<HTMLDivElement>(null)
  const active = useInView(intro)

  return (
    <section className="hero shell" id="top" aria-labelledby="hero-title">
      <div className="hero-copy" ref={intro} data-visible={active}>
        <div className="identity">
          <img src={person.portrait} alt={person.name} width="48" height="48" />
          <div><p>{hero.greeting}</p><p>{hero.role}</p></div>
        </div>
        <h1 id="hero-title">
          <span className="heading-part">{hero.heading[0]}</span>{' '}
          <span className="heading-part">{hero.heading[1]}</span><span className="sr-only"> {hero.phrases[0]}</span>
          <TypedPhrase active={active} />
        </h1>
        <p className="hero-summary">{hero.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">{hero.primary}</a>
          <a className="button button-secondary" href={person.social[1].href}><Github size={19} aria-hidden="true" />{hero.secondary}</a>
        </div>
        <p className="live-note"><span className="live-dot" aria-hidden="true" />{hero.live}</p>
      </div>
      <AgentConsole onJump={onJump} />
    </section>
  )
}
