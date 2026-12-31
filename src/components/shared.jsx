import { useEffect, useRef, useState } from 'react'
import { FaJava, FaHtml5, FaCss3Alt, FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa6'
import { SiSpringboot, SiPostgresql, SiJavascript, SiBootstrap, SiGit, SiEclipseide, SiAngular, SiClaude, SiCursor } from 'react-icons/si'
import { LuBoxes, LuMail, LuSearch } from 'react-icons/lu'
import { VscVscode } from 'react-icons/vsc'
import { me } from '../content.js'

export const tech = {
  java: { name: 'Java', use: 'Main language', Icon: FaJava, bg: '#f4f4f4', fg: '#e76f00' },
  spring: { name: 'Spring Boot', use: 'Back end services and APIs', Icon: SiSpringboot, bg: '#6db33f', fg: '#fff' },
  postgres: { name: 'PostgreSQL', use: 'Database', Icon: SiPostgresql, bg: '#336791', fg: '#fff' },
  micro: { name: 'Microservices', use: 'Splitting big apps into small services', Icon: LuBoxes, bg: '#0f766e', fg: '#fff' },
  angular: { name: 'Angular', use: 'Front end apps', Icon: SiAngular, bg: '#c3002f', fg: '#fff' },
  js: { name: 'JavaScript', use: 'Browser code', Icon: SiJavascript, bg: '#1c1c1c', fg: '#f7df1e' },
  html: { name: 'HTML', use: 'Page structure', Icon: FaHtml5, bg: '#e34f26', fg: '#fff' },
  css: { name: 'CSS', use: 'Layout and styling', Icon: FaCss3Alt, bg: '#2965f1', fg: '#fff' },
  bootstrap: { name: 'Bootstrap', use: 'Responsive pages', Icon: SiBootstrap, bg: '#7952b3', fg: '#fff' },
  git: { name: 'Git', use: 'Version control', Icon: SiGit, bg: '#f4f4f4', fg: '#f05032' },
  eclipse: { name: 'Eclipse', use: 'Java editor', Icon: SiEclipseide, bg: '#2c2255', fg: '#f7941e' },
  vscode: { name: 'VS Code', use: 'Front end editor', Icon: VscVscode, bg: '#0f2a3d', fg: '#3ea6ff' },
  claude: { name: 'Claude AI', use: 'AI help with code', Icon: SiClaude, bg: '#f4f4f4', fg: '#d97757' },
  cursor: { name: 'Cursor AI', use: 'AI code editor', Icon: SiCursor, bg: '#26251e', fg: '#f4f4f4' },
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Turns **phrase** into an underlined phrase. */
export function Rich({ children }) {
  return children.split('**').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

/** True once the element has scrolled into view. */
export function useSeen(threshold = 0.3) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

export function Avatar({ className = '' }) {
  return (
    <span className={`avatar ${className}`}>
      {me.photo ? <img src={me.photo} alt="" /> : <Silhouette />}
    </span>
  )
}

export function Silhouette() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="50" cy="41" r="17" fill="currentColor" />
      <path d="M14 104c0-24 15-38 36-38s36 14 36 38z" fill="currentColor" />
    </svg>
  )
}

export function Heading({ label, title, children, center }) {
  return (
    <div className={`heading ${center ? 'center' : ''}`}>
      <div>
        <p className="label">{label}</p>
        <h2>{title}</h2>
        {children && <p className="sub">{children}</p>}
      </div>
    </div>
  )
}

export function Photo({ className = '', ref }) {
  return (
    <figure className={`photo ${className}`} ref={ref}>
      {me.photo ? <img src={me.photo} alt={me.name} /> : <Silhouette />}
      <figcaption><span>{me.name}</span><small>{me.city}</small></figcaption>
    </figure>
  )
}

export function Social() {
  return (
    <div className="social">
      <a href={`mailto:${me.email}`} aria-label="Email"><LuMail /></a>
      <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a href={me.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
    </div>
  )
}

export function PageTitle({ title, children }) {
  return <header className="page-title"><h1>{title}</h1><p>{children}</p></header>
}

export function Search({ value, onChange, label }) {
  return (
    <label className="search">
      <LuSearch aria-hidden="true" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} aria-label={label} />
    </label>
  )
}

export function Empty({ query, clear }) {
  return <div className="empty" role="status"><p>Nothing matches “{query}”.</p><button className="btn" onClick={clear}>Show everything</button></div>
}
