import { useEffect, useRef } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { me } from '../content.js'
import { tech, reducedMotion } from './shared.jsx'

const Code = ({ children }) => <pre className="tile code">{children}</pre>
const Logo = ({ id }) => {
  const { Icon, bg, fg } = tech[id]
  return <div className="tile logo" style={{ background: bg, color: fg }}><Icon /></div>
}

const items = [
  <Logo id="java" />,
  <Code><b>@RestController</b>{'\nclass OrderApi {\n  '}<b>@GetMapping</b>{'\n  List<Order> all()\n}'}</Code>,
  <Logo id="spring" />,
  <div className="tile card"><strong>200 OK</strong><span>GET /api/orders</span></div>,
  <Logo id="postgres" />,
  <div className="tile table">{['id', 'name', 'total', '1', 'Asha', '420', '2', 'Dev', '185', '3', 'Mira', '760'].map((t, i) => <span key={i}>{t}</span>)}</div>,
  <Logo id="js" />,
  <Logo id="html" />,
  <Logo id="angular" />,
  <Logo id="css" />,
  <Logo id="bootstrap" />,
  <Logo id="claude" />,
  <Logo id="git" />,
  <Logo id="vscode" />,
  <Logo id="cursor" />,
  <Logo id="eclipse" />,
]

const clamp = (n) => Math.min(1, Math.max(0, n))

export default function Hero() {
  const hero = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const still = reducedMotion()
    const tiles = [...ring.current.children]
    let last = performance.now(), drift = 0, scroll = scrollY, visible = true, raf = 0

    const draw = (now) => {
      const dt = Math.min(now - last, 50)
      last = now
      if (!still) {
        drift += dt * 0.0035
        scroll += (scrollY - scroll) * (1 - 0.88 ** (dt / 16.7)) // ease towards the real scroll position
      }
      const w = hero.current.clientWidth, h = hero.current.clientHeight
      const rx = Math.max(Math.min(w * 0.42, 620), 200), ry = Math.min(h * 0.5, 440), cy = h * 0.6
      tiles.forEach((el, i) => {
        // angle from the top of the ring, -180 to 180
        const a = ((((i * 360) / tiles.length + drift + scroll * 0.09) % 360) + 540) % 360 - 180
        const rad = (a * Math.PI) / 180, away = Math.abs(a)
        const opacity = clamp((140 - away) / 45)
        const blur = Math.round(clamp((away - 65) / 60) * 14) / 2
        el.style.transform = `translate3d(${rx * Math.sin(rad)}px, ${cy - ry * Math.cos(rad)}px, 0) translate(-50%, -50%) rotate(${a * 0.28}deg)`
        el.style.opacity = opacity
        el.style.filter = blur ? `blur(${blur}px)` : 'none'
        el.style.visibility = opacity < 0.02 ? 'hidden' : 'visible'
      })
      if (!still && visible) raf = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) { last = performance.now(); draw(last) }
    })
    io.observe(hero.current)
    draw(last)
    const onResize = () => still && draw(last)
    addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onResize) }
  }, [])

  return (
    <section className="hero" id="home" ref={hero}>
      <div className="ring" ref={ring} aria-hidden="true">
        {items.map((item, i) => <div key={i}>{item}</div>)}
      </div>
      <div className="hero-text">
        <h1>I'm {me.name},<br />{me.role}</h1>
        <p>{me.tagline}</p>
        <a className="btn" href="#projects">See what I build <LuArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}
