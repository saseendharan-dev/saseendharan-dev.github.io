import { useEffect, useRef } from 'react'
import { LuArrowRight, LuMail } from 'react-icons/lu'
import { FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa6'
import { me } from '../content.js'
import { Photo, Rich, reducedMotion } from './shared.jsx'

export default function About() {
  const photo = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    let raf = 0
    const move = () => {
      raf = 0
      const box = photo.current.parentElement.getBoundingClientRect()
      const p = (box.top + box.height / 2) / innerHeight - 0.5
      photo.current.style.transform = `translateY(${p * 60}px)`
    }
    const onScroll = () => { raf ||= requestAnimationFrame(move) }
    move()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  return (
    <section className="about wrap" id="about">
      <div>
        <p className="label">About</p>
        <h2>A little about me</h2>
        <p className="about-text"><Rich>{me.about}</Rich></p>
        <a className="btn" href="/about/">More about me <LuArrowRight aria-hidden="true" /></a>
      </div>
      <div className="photo-slot">
        <Photo ref={photo} />
      </div>
      <div>
        <p className="label">Contact</p>
        <h2>Say hello</h2>
        <ul className="chips">
          <li><a href={`mailto:${me.email}`}><i><LuMail /></i>{me.email}</a></li>
          <li><a href={me.linkedin} target="_blank" rel="noreferrer"><i><FaLinkedinIn /></i>LinkedIn</a></li>
          <li><a href={me.github} target="_blank" rel="noreferrer"><i><FaGithub /></i>GitHub</a></li>
          <li><a href={me.whatsapp} target="_blank" rel="noreferrer"><i><FaWhatsapp /></i>WhatsApp</a></li>
        </ul>
      </div>
    </section>
  )
}
