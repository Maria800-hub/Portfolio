import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToId, scrollToTopInstant } from '../lib/scroll'

/**
 * Handles scroll position on route changes:
 *  - new route without a hash → jump to top instantly
 *  - route with a hash (/#contact) → smooth-scroll to that section once the page is ready
 */
export default function ScrollManager({ ready }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    if (!ready) return undefined
    if (!hash) {
      scrollToTopInstant()
      return undefined
    }
    const id = hash.slice(1)
    const timer = setTimeout(() => scrollToId(id), 120)
    return () => clearTimeout(timer)
  }, [pathname, hash, ready])

  return null
}
