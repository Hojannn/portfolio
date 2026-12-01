import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import Log from './components/Log.jsx'
import LatestNote from './components/LatestNote.jsx'
import useRoute from './hooks/useRoute.js'

// Each navbar link shows one page; the page is picked from the URL hash.
const pages = {
  home: () => (
    <>
      <Hero />
      <Marquee />
      <LatestNote />
    </>
  ),
  about: About,
  log: Log,
  stack: Skills,
  projects: Projects,
  certificates: Certificates,
  contact: Contact,
}

export default function App() {
  const route = useRoute()
  const Page = pages[route]

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-bg font-sans text-fg transition-colors">
      <Navbar route={route} />
      {/* last section stretches so its background fills short pages */}
      <main key={route} className="animate-page flex flex-1 flex-col [&>section:last-child]:flex-1">
        <Page />
      </main>
    </div>
  )
}
