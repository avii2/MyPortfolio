import { useEffect, useRef, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { content } from '../content.ts'

const { nav, person, ui } = content

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const menuLinks = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (open) menuLinks.current?.querySelector('a')?.focus()
  }, [open])

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
    const sections = nav.map(({ id }) => document.getElementById(id))
    let frame: number | undefined

    function update() {
      frame = undefined
      setScrolled(window.scrollY > 12)
      let index = -1
      sections.forEach((section, position) => {
        if (section && section.getBoundingClientRect().top <= 162) index = position
      })
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      setActive(nearBottom && window.scrollY > 0 ? 'contact' : index >= 0 ? nav[index].id : '')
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
  }, [])

  function toggleTheme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setDark(next === 'dark')
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Storage is optional. */ }
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <nav className="nav-pill" aria-label={ui.navigation} data-scrolled={scrolled}>
        <a className="nav-portrait" href="#top" aria-label={ui.home} onClick={() => setOpen(false)}>
          <img src={person.portrait} alt="" width="44" height="44" />
        </a>
        <ul ref={menuLinks} className="nav-links" id="nav-links" data-open={open}>
          {nav.map(({ label, id }) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="theme-button" type="button" aria-label={dark ? ui.themeLight : ui.themeDark} onClick={toggleTheme}>
            {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a className="nav-resume" href={person.resume} download><Download size={17} aria-hidden="true" />{ui.resume}</a>
          <button ref={menuButton} className="menu-button" type="button" aria-controls="nav-links" aria-expanded={open}
            aria-label={open ? ui.menuClose : ui.menuOpen} onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
