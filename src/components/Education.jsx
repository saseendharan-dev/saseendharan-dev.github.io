import { education } from '../content.js'
import { Heading } from './shared.jsx'

export default function Education() {
  return (
    <section className="study" id="education">
      <div className="wrap">
        <Heading label="Education" title="Where I've studied">From mechanical engineering to software</Heading>
        <ul className="jobs">
          {education.map((e) => (
            <li key={e.place}>
              <span className="job-logo" aria-hidden="true">{e.logo}</span>
              <div><h3>{e.place}</h3><small>{e.dates}</small></div>
              <p>{e.course}</p>
              <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
