import { skills } from '../content.js'
import { Heading, tech } from './shared.jsx'

const Row = ({ hidden }) => (
  <ul aria-hidden={hidden}>
    {skills.map((id) => {
      const { Icon, name, bg, fg } = tech[id]
      return <li key={id}><i style={{ background: bg, color: fg }}><Icon /></i>{name}</li>
    })}
  </ul>
)

export default function Toolkit() {
  return (
    <section className="toolkit" id="skills">
      <Heading label="Skills" title="Tools I use" center />
      <div className="marquee"><div><Row /><Row hidden /></div></div>
    </section>
  )
}
