import { useEffect, useState } from 'react'

const read = (query) =>
  typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false

/** Subscribe to a CSS media query. Initial value is read synchronously (no flash). */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => read(query))

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}
