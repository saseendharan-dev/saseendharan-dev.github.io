import { LuShip, LuTicketCheck, LuMessagesSquare } from 'react-icons/lu'
import { jobs } from '../content.js'
import { Heading } from './shared.jsx'

const icons = { freight: LuShip, tickets: LuTicketCheck, customers: LuMessagesSquare }

export default function Work() {
  return (
    <section className="work dots" id="work">
      <div className="wrap">
        <Heading label="Experience" title="Where I've worked">Software for shipping and logistics</Heading>
        {jobs.map((job) => (
          <article key={job.company}>
            <ul className="jobs">
              <li>
                <span className="job-logo company" aria-hidden="true"><img src={job.logo} alt="" /></span>
                <div>
                  <h3><a href={job.url} target="_blank" rel="noreferrer">{job.company}</a></h3>
                  <small>{job.dates}</small>
                </div>
                <p>{job.role}</p>
              </li>
            </ul>
            <ul className="wins">
              {job.wins.map((w) => {
                const Icon = icons[w.icon]
                return <li key={w.title}><Icon aria-hidden="true" /><h4>{w.title}</h4><p>{w.text}</p></li>
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
