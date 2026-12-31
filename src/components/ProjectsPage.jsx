import { LuArrowRight } from 'react-icons/lu'
import { projects } from '../content.js'
import { PageTitle } from './shared.jsx'

export default function ProjectsPage() {
  return (
    <main className="wrap">
      <PageTitle title="Projects">What I've built, and how it works</PageTitle>
      <div className="showcase">
        {projects.map((p) => (
          <article key={p.name}>
            <a className="showcase-shot" href={p.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
              <span className="bar"><i /><i /><i /></span>
              <img src={p.image} alt="" />
            </a>
            <div>
              <h2><i style={{ background: p.color }} aria-hidden="true">{p.name[0]}</i>{p.name}</h2>
              <p className="lead">{p.line}</p>
              <h3>What it does</h3>
              <p>{p.does}</p>
              <h3>Built with</h3>
              <p>{p.stack}</p>
              <div className="links">
                <a href={p.url} target="_blank" rel="noreferrer">Website <LuArrowRight aria-hidden="true" /></a>
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">GitHub <LuArrowRight aria-hidden="true" /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
