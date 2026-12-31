import { certificates } from '../content.js'
import { Heading, useSeen } from './shared.jsx'

const tilt = [-2, 1.6, -1.2]

export default function Certificates() {
  const [ref, seen] = useSeen(0.25)
  return (
    <section className="certs dots" id="certificates">
      <div className="wrap">
        <Heading label="Certificates" title="Training I've finished" center />
        <ul className={`board ${seen ? 'in' : ''}`} ref={ref}>
          {certificates.map((c, i) => (
            <li key={c.title} style={{ '--tilt': `${tilt[i % 3]}deg`, '--delay': `${i * 110}ms` }}>
              <h3>{c.title}</h3>
              <small>{c.dates}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
