import { useEffect, useState } from 'react'

export const routes = ['about', 'stack', 'projects', 'certificates', 'contact']

// The current page comes from the URL hash: "#projects" -> "projects".
// Anything else (empty hash, unknown hash) is the home page.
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
