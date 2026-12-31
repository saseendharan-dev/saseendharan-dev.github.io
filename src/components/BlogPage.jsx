import { useEffect, useState } from 'react'
import { LuArrowLeft } from 'react-icons/lu'
import { posts, minutes } from '../posts.js'
import { me } from '../content.js'
import Cover from './Covers.jsx'
import { Empty, PageTitle, Search } from './shared.jsx'

const link = (p) => `/blog/?post=${p.slug}`

const Card = ({ post }) => (
  <a className="tilecard" href={link(post)}>
    <Cover name={post.cover} />
    <h2>{post.title}</h2>
    <small>{minutes(post)} min read</small>
  </a>
)

function Block({ b }) {
  if (typeof b === 'string') return <p>{b}</p>
  if (b.h) return <h2>{b.h}</h2>
  if (b.code) return <pre tabIndex={0}>{b.code}</pre>
  return <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
}

function Post({ post }) {
  useEffect(() => { document.title = `${post.title} | ${me.name}` }, [post])
  const next = [1, 2, 3].map((n) => posts[(posts.indexOf(post) + n) % posts.length])
  return (
    <main className="wrap">
      <article className="post">
        <a className="back" href="/blog/"><LuArrowLeft aria-hidden="true" /> All posts</a>
        <h1>{post.title}</h1>
        <p className="lead">{post.intro}</p>
        <Cover name={post.cover} />
        <div className="prose">{post.body.map((b, i) => <Block key={i} b={b} />)}</div>
      </article>
      <h2 className="row-title">Read next</h2>
      <div className="tilegrid">{next.map((p) => <Card key={p.slug} post={p} />)}</div>
    </main>
  )
}

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const post = posts.find((p) => p.slug === new URLSearchParams(location.search).get('post'))
  if (post) return <Post post={post} />

  const q = query.trim().toLowerCase()
  const found = posts.filter((p) => `${p.title} ${p.intro} ${JSON.stringify(p.body)}`.toLowerCase().includes(q))
  return (
    <main className="wrap">
      <PageTitle title="Blog">Notes on Java, databases and logistics software</PageTitle>
      <Search value={query} onChange={setQuery} label="Search posts" />
      {found.length ? <div className="tilegrid">{found.map((p) => <Card key={p.slug} post={p} />)}</div> : <Empty query={query} clear={() => setQuery('')} />}
    </main>
  )
}
