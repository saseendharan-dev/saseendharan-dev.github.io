import { useEffect, useRef, useState } from 'react'
import { folders } from '../content.js'
import { Heading, tech } from './shared.jsx'

function Folder({ folder }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const { Icon } = tech[folder.icon]

  // Without a mouse, folders open as they pass the middle of the screen.
  useEffect(() => {
    if (matchMedia('(hover: hover)').matches) return
    const io = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), { rootMargin: '-25% 0px -25% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <article className={`folder-col ${open ? 'open' : ''}`} ref={ref}>
      <div className="folder" aria-hidden="true">
        <div className="folder-back" />
        {folder.items.slice(0, 3).map((n) => <div className="paper" key={n.title}><p>{n.title}</p></div>)}
        <div className="folder-front">
          <svg viewBox="0 0 360 206" preserveAspectRatio="none">
            <path d="M.5 14Q.5.5 14 .5H160C184 .5 188 26 212 26H346Q359.500 26 359.500 40V192Q359.500 205.500 346 205.500H14Q.5 205.500.5 192Z" />
          </svg>
          <span><Icon />{folder.label}</span>
        </div>
      </div>
      <h3>{folder.title}</h3>
      <ul>{folder.items.map((n) => <li key={n.title}>{n.url ? <a href={n.url} target="_blank" rel="noreferrer">{n.title}</a> : n.title}</li>)}</ul>
    </article>
  )
}

export default function Folders() {
  return (
    <section className="notes wrap" id="code">
      <Heading label="Code" title="Open a folder" center />
      <div className="folders">{folders.map((f) => <Folder key={f.label} folder={f} />)}</div>
    </section>
  )
}
