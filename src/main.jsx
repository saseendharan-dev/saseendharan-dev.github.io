import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fustat'
import '@fontsource/instrument-serif'
import './styles.css'
import Nav from './components/Nav.jsx'
import HomePage from './components/HomePage.jsx'
import AboutPage from './components/AboutPage.jsx'
import ProjectsPage from './components/ProjectsPage.jsx'
import BlogPage from './components/BlogPage.jsx'
import ResourcesPage from './components/ResourcesPage.jsx'
import Contact from './components/Contact.jsx'

const pages = { home: HomePage, about: AboutPage, projects: ProjectsPage, blog: BlogPage, resources: ResourcesPage }

// Each html file names its page in <body data-page>.
const page = document.body.dataset.page
const Page = pages[page]

function App() {
  // Arriving at /#work from another page: the section only exists once React has drawn it.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Nav page={page} />
      <Page />
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
