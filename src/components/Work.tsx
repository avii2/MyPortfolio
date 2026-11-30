import { useRef } from 'react'
import { Boxes, ChartNoAxesCombined, Database, FileText, Github, Image, Network, Play, ScanLine, Terminal } from 'lucide-react'
import { content } from '../content.ts'
import type { Project, ProjectLink } from '../content.ts'
import { useInView } from '../hooks.ts'

const { work, ui } = content
const linkIcons = { github: Github, image: Image, video: Play }

export type ProjectFilter = typeof work.filters[number]['id']

function WorkLink({ link, title, className }: { link: ProjectLink; title: string; className?: string }) {
  const Icon = linkIcons[link.kind]
  return (
    <a className={className} href={link.href}>
      <Icon size={17} aria-hidden="true" />{link.label}<span className="sr-only"> · {title}</span>
    </a>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref)
  const nodeIcons = [FileText, project.category === 'security' ? ScanLine : Database, Network, Boxes, Terminal]
  const lastIcon = project.category === 'ml' ? ChartNoAxesCombined : Terminal

  return (
    <article ref={ref} id={project.id} tabIndex={-1} className="project-card" data-span={project.span}
      data-tone={project.tone} data-visible={visible} onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
      }}>
      <div className="project-copy">
        <ul className="tag-list" aria-label={work.tagLabel}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.outcome && <p className="project-outcome">{project.outcome}</p>}
      </div>
      <div className="pipeline" role="group" aria-label={ui.pipeline}>
        <ol>
          {project.pipeline.map((node, index) => {
            const Icon = index === project.pipeline.length - 1 ? lastIcon : nodeIcons[index] ?? Boxes
            return <li key={node}>
              <span className="pipeline-icon"><Icon size={17} aria-hidden="true" /></span>
              <span>{node}</span>
            </li>
          })}
        </ol>
        <div className="pipeline-wire" aria-hidden="true"><span className="packet-travel"><i /></span></div>
      </div>
      <WorkLink className="project-link" link={project.link} title={project.title} />
    </article>
  )
}

export default function Work({ filter, onFilter }: { filter: ProjectFilter; onFilter: (value: ProjectFilter) => void }) {
  const projects = work.projects.filter((project) => filter === 'all' || project.category === filter)

  return (
    <section id="work" className="section-space shell" aria-labelledby="work-title" tabIndex={-1}>
      <div className="work-heading">
        <div>
          <p className="section-label">{work.label}</p>
          <h2 id="work-title">{work.heading}</h2>
          <p className="section-summary">{work.summary}</p>
        </div>
        <div className="filters" role="group" aria-label={work.filterLabel}>
          {work.filters.map(({ id, label }) => <button type="button" key={id} aria-pressed={filter === id}
            aria-controls="project-grid" onClick={() => onFilter(id)}>{label}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{work.projectCount.replace('{count}', String(projects.length))}</p>
      <div id="project-grid" className="work-grid" data-filter={filter}>
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <section className="more-builds" aria-labelledby="more-title">
        <h3 id="more-title">{work.moreHeading}</h3>
        <ul>
          {work.more.map(({ title, description, link }) => (
            <li key={title}>
              <div><h4>{title}</h4><p>{description}</p></div>
              <WorkLink link={link} title={title} />
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
