import { useEffect, useRef, useState } from 'react'
import {
  Award, Boxes, Check, CircleCheck, Clipboard, Code2, Cpu, Crosshair, Download,
  Github, GraduationCap, Layers3, Linkedin, MapPin, Radio, Search, Server,
  ShieldCheck, Trophy, Users, Wrench,
} from 'lucide-react'
import { content } from './content.ts'
import type { Destination } from './content.ts'
import { useInView, useReducedMotion } from './hooks.ts'
import Hero from './components/Hero.tsx'
import Navigation from './components/Navigation.tsx'
import Work from './components/Work.tsx'
import type { ProjectFilter } from './components/Work.tsx'

const { person, now, approach, experience, proof, contact, ui } = content

function Now() {
  const icons = [Cpu, ShieldCheck, Users]

  return (
    <section id="now" className="now shell" aria-labelledby="now-title" tabIndex={-1}>
      <div className="now-intro">
        <p className="section-label"><Radio size={16} aria-hidden="true" />{now.label}</p>
        <h2 id="now-title">{now.heading}</h2>
      </div>
      {now.notes.map(({ title, description }, index) => {
        const Icon = icons[index]
        return <div className="now-note" key={title}>
          <span className="icon-tile"><Icon size={19} aria-hidden="true" /></span>
          <h3>{title}</h3><p>{description}</p>
        </div>
      })}
    </section>
  )
}

function Approach() {
  const stages = useRef<HTMLOListElement>(null)
  const visible = useInView(stages)
  const stageIcons = [Crosshair, Search, Wrench, CircleCheck, Server]
  const toolIcons = [Cpu, Layers3, Boxes, Code2]

  return (
    <section className="section-space section-band" id="approach" aria-labelledby="approach-title">
      <div className="shell">
        <p className="section-label">{approach.label}</p>
        <h2 id="approach-title">{approach.heading}</h2>
        <div className="approach-rail" data-visible={visible}>
          <div className="rail-line" aria-hidden="true"><span className="packet-travel"><i /></span></div>
          <ol ref={stages}>
            {approach.stages.map(({ title, description }, index) => {
              const Icon = stageIcons[index]
              return <li key={title} style={{ '--stage-delay': `${index * 1.175}s` } as React.CSSProperties}>
                <span className="stage-node" aria-hidden="true">{index + 1}</span>
                <div className="stage-description">
                  <Icon size={21} aria-hidden="true" />
                  <h3>{title}</h3><p>{description}</p>
                </div>
              </li>
            })}
          </ol>
        </div>
        <h3 className="toolbox-title">{approach.toolboxHeading}</h3>
        <div className="toolbox">
          {approach.toolbox.map(({ title, tools }, index) => {
            const Icon = toolIcons[index]
            return <div key={title}>
              <h4><Icon size={18} aria-hidden="true" />{title}</h4>
              <ul className="tag-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          })}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const timeline = useRef<HTMLOListElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  const visible = useInView(timeline)
  const reduced = useReducedMotion()

  useEffect(() => {
    const list = timeline.current
    const line = progress.current
    if (!list || !line || !visible || reduced) return

    let frame: number | undefined
    function update() {
      frame = undefined
      if (!list || !line) return
      const { top, height } = list.getBoundingClientRect()
      const scale = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - top) / height))
      line.style.transform = `scaleY(${scale})`
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [visible, reduced])

  return (
    <section id="experience" className="section-space shell experience" aria-labelledby="experience-title">
      <div>
        <p className="section-label">{experience.label}</p>
        <h2 id="experience-title">{experience.heading}</h2>
      </div>
      <div className="timeline">
        <span className="timeline-track" aria-hidden="true"><span ref={progress} /></span>
        <ol ref={timeline}>
          {experience.roles.map((role) => (
            <li key={role.title}>
              <span className="timeline-node" aria-hidden="true" />
              <div className="role-meta"><h3>{role.title}</h3><span className="role-date">{role.date}</span></div>
              <p className="organization">{role.organization}{'location' in role && ` · ${role.location}`}</p>
              <p>{role.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Proof() {
  const icons = [GraduationCap, Award, Trophy]

  return (
    <section id="proof" className="section-space section-band" aria-labelledby="proof-title" tabIndex={-1}>
      <div className="shell">
        <p className="section-label">{proof.label}</p>
        <h2 id="proof-title">{proof.heading}</h2>
        <div className="proof-panels">
          {proof.panels.map(({ title, items }, index) => {
            const Icon = icons[index]
            return <article key={title} className="proof-panel">
              <span className="icon-tile"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <ul>{items.map(({ label, href, detail }) => <li key={label}>
                {href ? <a href={href}>{label}</a> : <strong>{label}</strong>}
                {detail && <p>{detail}</p>}
              </li>)}</ul>
            </article>
          })}
        </div>
        <details className="evidence-disclosure" id="evidence">
          <summary>{ui.showEvidence}</summary>
          <div className="evidence-content">
            <h3>{proof.certificateHeading}</h3>
            <ul className="certificate-list">
              {proof.certificates.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
            <h3>{proof.eventsHeading}</h3>
            <div className="event-grid">
              {proof.events.map((event) => <article key={event.title}>
                {'image' in event && <img src={event.image} alt={event.alt} width="480" height="270" loading="lazy" decoding="async" />}
                <h4>{event.title}</h4><p>{event.description}</p>
                {'href' in event && <a href={event.href}>{ui.evidence}<span className="sr-only"> · {event.title}</span></a>}
              </article>)}
            </div>
          </div>
        </details>
      </div>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const emailLink = useRef<HTMLAnchorElement>(null)
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(reset.current), [])

  async function copyEmail() {
    clearTimeout(reset.current)
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setMessage(contact.copied)
      reset.current = setTimeout(() => { setCopied(false); setMessage('') }, 2500)
    } catch {
      const selection = window.getSelection()
      const anchor = emailLink.current
      if (selection && anchor) {
        const range = document.createRange()
        range.selectNodeContents(anchor)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopied(false)
      setMessage(contact.copyError)
    }
  }

  return (
    <section id="contact" className="section-space shell" aria-labelledby="contact-title">
      <div className="contact-panel">
        <p className="section-label">{contact.label}</p>
        <h2 id="contact-title">{contact.heading}</h2>
        <div className="email-row">
          <a ref={emailLink} className="email-link" href={`mailto:${person.email}`}>{person.email}</a>
          <button className="button button-copy" type="button" onClick={() => void copyEmail()}>
            {copied ? <Check size={17} aria-hidden="true" /> : <Clipboard size={17} aria-hidden="true" />}
            {copied ? contact.copied : contact.copy}
          </button>
        </div>
        <p className={message && !copied ? 'copy-message' : 'sr-only'} role="status">{message}</p>
        <div className="contact-links">
          {person.social.map(({ label, href }, index) => {
            const Icon = [Linkedin, Github, null][index]
            return <a key={href} href={href}>{Icon && <Icon size={17} aria-hidden="true" />}{label}</a>
          })}
          <a href={person.resume} download><Download size={17} aria-hidden="true" />{ui.resume}</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [filter, setFilter] = useState<ProjectFilter>('all')

  function jump(destination: Destination) {
    if (destination === 'graph-rag') setFilter('all')
    requestAnimationFrame(() => {
      const target = document.getElementById(destination)
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <>
      <a className="skip-link" href="#main">{ui.skip}</a>
      <div className="hero-backdrop" aria-hidden="true"><span /></div>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero onJump={jump} />
        <Now />
        <Work filter={filter} onFilter={setFilter} />
        <Approach />
        <Experience />
        <Proof />
        <Contact />
      </main>
      <footer className="site-footer shell">
        <span><strong>{person.name}</strong><span><MapPin size={15} aria-hidden="true" />{person.location}</span></span>
        <a href="/llms.txt">{ui.agentSummary}</a>
      </footer>
    </>
  )
}
