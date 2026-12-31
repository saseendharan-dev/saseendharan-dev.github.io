import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { LuHouse, LuUser, LuFolder, LuFileText, LuLayoutGrid, LuMoon, LuSun } from 'react-icons/lu'
import { me } from '../content.js'
import { Avatar, reducedMotion } from './shared.jsx'

const links = [
  ['home', 'Home', LuHouse, '/'],
  ['about', 'About', LuUser, '/about/'],
  ['projects', 'Projects', LuFolder, '/projects/'],
  ['blog', 'Blog', LuFileText, '/blog/'],
  ['resources', 'Resources', LuLayoutGrid, '/resources/'],
]

export default function Nav({ page }) {
  const pill = useRef(null)
  const [compact, setCompact] = useState(false)
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [width, setWidth] = useState(560)

  useEffect(() => {
    const onScroll = () => {
      setCompact(scrollY > 80)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(() => setWidth(pill.current.offsetWidth))
    ro.observe(pill.current)
    return () => { removeEventListener('scroll', onScroll); ro.disconnect() }
  }, [])

  // The new theme opens as a circle from the button.
  const toggle = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || reducedMotion()) return apply()
    const r = e.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty('--x', `${r.left + r.width / 2}px`)
    document.documentElement.style.setProperty('--y', `${r.top + r.height / 2}px`)
    document.startViewTransition(apply)
  }

  return (
    <header className={`nav ${compact ? 'compact' : ''}`} style={{ '--pill': `${width}px` }}>
      <a className="brand" href="/" aria-label={`${me.name}, home`}>
        <Avatar />
        <span className="brand-name">{me.name}</span>
      </a>
      <nav className="pill" ref={pill} aria-label="Main">
        {links.map(([id, text, Icon, url]) => (
          <a key={id} href={url} className={page === id ? 'on' : ''} aria-current={page === id ? 'page' : undefined} aria-label={text}>
            <Icon aria-hidden="true" /><span>{text}</span>
          </a>
        ))}
        <button onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <LuMoon /> : <LuSun />}
        </button>
      </nav>
      <a className="hello" href="#contact" aria-label="Say hello">
        <i aria-hidden="true">👋</i><span>Say hello</span>
      </a>
    </header>
  )
}
