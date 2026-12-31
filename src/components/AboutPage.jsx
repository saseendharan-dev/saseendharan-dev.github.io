import { useEffect, useRef, useState } from 'react'
import { me, story, jobs, education, certificates, skills } from '../content.js'
import { Heading, Photo, Rich, Social, tech } from './shared.jsx'

const sections = [['experience', 'Experience'], ['education', 'Education'], ['certificates', 'Certificates'], ['toolkit', 'Toolkit']]

export default function AboutPage() {
  const page = useRef(null)
  const [active, setActive] = useState('experience')

  // Each timeline fills as you read, and the side menu follows along.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      page.current.querySelectorAll('.timeline').forEach((line) => {
        const box = line.getBoundingClientRect()
        line.style.setProperty('--done', Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height)))
      })
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter(([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4)
      setActive(atEnd ? sections.at(-1)[0] : passed.at(-1)?.[0] ?? 'experience')
    }
    const onScroll = () => { raf ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  return (
    <main className="wrap" ref={page}>
      <section className="intro">
        <div>
          <h1>About me</h1>
          {story.map((p) => <p key={p}><Rich>{p}</Rich></p>)}
          <Social />
        </div>
        <Photo className="tilted" />
      </section>

      <div className="reading">
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {sections.map(([id, text]) => (
              <li key={id}><a href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>{text}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <section id="experience">
            <Heading label="Experience" title="Where I've worked" />
            <ol className="timeline">
              {jobs.map((job) => (
                <li key={job.company}>
                  <span className="job-logo company" aria-hidden="true"><img src={job.logo} alt="" /></span>
                  <div className="stop">
                    <div className="stop-top"><h3><a href={job.url} target="_blank" rel="noreferrer">{job.company}</a></h3><span>{job.role}</span></div>
                    <small>{job.dates}</small>
                    <ul>{job.wins.map((w) => <li key={w.title}><b>{w.title}.</b> {w.text}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="education">
            <Heading label="Education" title="Where I've studied" />
            <ol className="timeline">
              {education.map((e) => (
                <li key={e.place}>
                  <span className="job-logo company" aria-hidden="true">{e.logo}</span>
                  <div className="stop">
                    <div className="stop-top"><h3>{e.place}</h3><span>{e.course}</span></div>
                    <small>{e.dates}</small>
                    <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="certificates">
            <Heading label="Certificates" title="Training I've finished" />
            <dl className="facts">
              {certificates.map((c) => <div key={c.title}><dt>{c.title}</dt><dd>{c.dates}</dd></div>)}
            </dl>
          </section>

          <section id="toolkit">
            <Heading label="Toolkit" title="Tools I use" />
            <ul className="tools">
              {skills.map((id) => {
                const { Icon, name, use, bg, fg } = tech[id]
                return <li key={id}><i style={{ background: bg, color: fg }}><Icon /></i><div><h3>{name}</h3><p>{use}</p></div></li>
              })}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
