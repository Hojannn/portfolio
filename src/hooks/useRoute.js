import { useEffect, useState } from 'react'
import projects from '../data/projects.js'
import certificates from '../data/certificates.js'
import log from '../data/log.js'

// Pages backed by a data list are hidden (from the menu and the URL) while the list is empty.
const empty = {
  log: log.length === 0,
  projects: projects.length === 0,
  certificates: certificates.length === 0,
}

export const routes = ['about', 'log', 'stack', 'projects', 'certificates', 'contact'].filter((r) => !empty[r])

// The current page comes from the URL hash: "#projects" -> "projects".
// Anything else (empty hash, unknown or hidden hash) is the home page.
function readRoute() {
  const hash = window.location.hash.slice(1)
  return routes.includes(hash) ? hash : 'home'
}

export default function useRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
