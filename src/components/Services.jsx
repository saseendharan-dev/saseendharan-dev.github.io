import { services } from '../content.js'
import { Heading } from './shared.jsx'

export default function Services() {
  return (
    <section className="services wrap" id="services">
      <Heading label="What I do" title="Every layer of the app" />
      <div className="cards">
        {services.map((s) => (
          <article key={s.title}>
            <div className="snippet"><small>{s.file}</small><pre>{s.code}</pre></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
