import { LuArrowRight } from 'react-icons/lu'
import { me } from '../content.js'
import { Avatar, Social } from './shared.jsx'

const subject = encodeURIComponent('Hello from your portfolio')
const mailto = `mailto:${me.email}?subject=${subject}`
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(me.email)}&su=${subject}`

// Many computers have no mail app, so a mailto link does nothing there. Open Gmail instead.
// Phones keep mailto, which opens their mail app.
function write(e) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
  e.preventDefault()
  window.open(gmail, '_blank', 'noopener')
}

export default function Contact() {
  return (
    <footer className="wrap" id="contact">
      <section className="talk dots">
        <p className="label">Contact</p>
        <h2>Let's talk</h2>
        <p className="sub">About a job, a project, or anything Java</p>
        <a className="btn" href={mailto} onClick={write}>Email me <LuArrowRight aria-hidden="true" /></a>
        <p className="address">or write to <a href={mailto}>{me.email}</a></p>
      </section>
      <div className="foot">
        <div className="foot-top">
          <Avatar className="square" />
          <p>{me.footer}</p>
          <Social />
        </div>
        <div className="foot-end">
          <nav aria-label="Footer">
            <a href="/">Home</a><a href="/about/">About</a><a href="/#work">Work</a><a href="/projects/">Projects</a><a href="/blog/">Blog</a><a href="/resources/">Resources</a>
          </nav>
          <small>© {new Date().getFullYear()} {me.name}, {me.city}</small>
        </div>
      </div>
    </footer>
  )
}
