import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { resources } from '../resources.js'
import { Empty, PageTitle, Search, tech } from './shared.jsx'

const groups = [...new Set(resources.map((r) => r.group))]

const Card = ({ r }) => {
  const { Icon, bg, fg } = tech[r.logo]
  return (
    <a className="tilecard" href={r.url} target="_blank" rel="noreferrer">
      <div className="logo-cover" style={{ '--c': bg === '#f4f4f4' ? fg : bg }}><i style={{ background: bg, color: fg }}><Icon /></i></div>
      <div className="tile-top"><h3>{r.name}</h3><small>{r.kind}</small></div>
      <p>{r.text}</p>
      <span className="open">Open <LuArrowRight aria-hidden="true" /></span>
    </a>
  )
}

export default function ResourcesPage() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const q = query.trim().toLowerCase()
  const found = resources.filter((r) => (group === 'All' || r.group === group) && Object.values(r).join(' ').toLowerCase().includes(q))
  const reset = () => { setQuery(''); setGroup('All') }

  return (
    <main className="wrap">
      <PageTitle title="Take what you need">Sites worth saving if you build with Java</PageTitle>
      <Search value={query} onChange={setQuery} label={`Search ${resources.length} resources`} />
      <div className="filters" role="group" aria-label="Filter by topic">
        {['All', ...groups].map((g) => <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
      </div>
      {groups.map((g) => {
        const items = found.filter((r) => r.group === g)
        return items.length > 0 && (
          <section key={g} className="shelf">
            <h2 className="row-title">{g}</h2>
            <div className="tilegrid">{items.map((r) => <Card key={r.name} r={r} />)}</div>
          </section>
        )
      })}
      {!found.length && <Empty query={query} clear={reset} />}
    </main>
  )
}
