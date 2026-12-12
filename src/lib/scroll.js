const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smoothly scroll to a section by id ("home" scrolls to the very top). */
export function scrollToId(id, { instant = false } = {}) {
  const behavior = instant || prefersReducedMotion() ? 'auto' : 'smooth'
  if (id === 'home' || !id) {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior, block: 'start' })
}

/** Jump instantly (used on route changes, overrides CSS smooth scrolling). */
export function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}
