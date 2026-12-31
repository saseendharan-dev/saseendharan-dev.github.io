import { useLayoutEffect, useRef, useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { projects } from '../content.js'
import { Heading } from './shared.jsx'

export default function Projects() {
  const [index, setIndex] = useState(0)
  const tabs = useRef([])
  const [thumb, setThumb] = useState({ left: 0, width: 0 })
  const project = projects[index]

  useLayoutEffect(() => {
    const place = () => {
      const el = tabs.current[index]
      setThumb({ left: el.offsetLeft, width: el.offsetWidth })
    }
    place()
    document.fonts.ready.then(place)
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [index])

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = (index + step + projects.length) % projects.length
    setIndex(next)
    tabs.current[next].focus()
  }

  return (
    <section className="projects wrap" id="projects">
      <Heading label="Projects" title="Things I've built" center />
      <div className="tabs" role="tablist" aria-label="Projects" onKeyDown={onKey}>
        <span className="thumb" style={thumb} />
        {projects.map((p, i) => (
          <button key={p.name} ref={(el) => { tabs.current[i] = el }} role="tab" id={`tab-${i}`} aria-controls="project-panel"
            aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
            <i style={{ background: p.color }}>{p.name[0]}</i>{p.name}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id="project-panel" aria-labelledby={`tab-${index}`}>
        <div className="panel-top">
          <h3>{project.name}</h3>
          <p>{project.line}</p>
          {project.url && <a href={project.url} target="_blank" rel="noreferrer">Open project <LuArrowRight /></a>}
        </div>
        <div className="shot" key={index}>
          <img src={project.image} alt={`${project.name} home page`} />
        </div>
      </div>
      <p className="more"><a className="btn" href="/projects/">See all projects <LuArrowRight aria-hidden="true" /></a></p>
    </section>
  )
}
