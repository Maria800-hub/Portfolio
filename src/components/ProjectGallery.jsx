import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard'

/**
 * Horizontal project gallery that behaves like a native scroller:
 *  - trackpad / shift+wheel / touch swipe  → native overflow scrolling (+ scroll snap)
 *  - mouse drag                            → pointer handlers below (touch is left to the browser)
 *  - arrow buttons + ← → keys              → smooth scroll by one card
 *  - vertical wheel/touch                  → untouched, the page scrolls normally
 * A drag never triggers the card link (the click is cancelled in the capture phase),
 * and text can still be selected (selection is only cleared once a drag actually starts).
 */
export default function ProjectGallery({ items, header }) {
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [edge, setEdge] = useState({ start: true, end: false })
  const reduce = useReducedMotion()

  // Width of one card + the gap between cards
  const stepSize = useCallback(() => {
    const list = trackRef.current?.firstElementChild
    const first = list?.firstElementChild
    if (!first) return 300
    return first.getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0)
  }, [])

  // Update the progress thumb, the counter and the arrow states (no re-render unless values change)
  const sync = useCallback(() => {
    const t = trackRef.current
    if (!t) return
    const max = t.scrollWidth - t.clientWidth
    const visible = t.scrollWidth > 0 ? Math.min(1, t.clientWidth / t.scrollWidth) : 1
    const p = max > 0 ? t.scrollLeft / max : 0

    if (thumbRef.current) {
      thumbRef.current.style.width = `${visible * 100}%`
      thumbRef.current.style.transform = `translateX(${p * ((1 - visible) / visible) * 100}%)`
    }
    const atStart = t.scrollLeft <= 2
    const atEnd = max <= 2 || t.scrollLeft >= max - 2
    setEdge((prev) => (prev.start === atStart && prev.end === atEnd ? prev : { start: atStart, end: atEnd }))
    const i = atEnd && max > 2 ? items.length - 1 : Math.round(t.scrollLeft / stepSize())
    setIndex(Math.min(items.length - 1, Math.max(0, i)))
  }, [items.length, stepSize])

  useEffect(() => {
    const t = trackRef.current
    if (!t) return undefined
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(sync)
    }
    t.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(onScroll)
    ro.observe(t)
    sync()
    return () => {
      cancelAnimationFrame(raf)
      t.removeEventListener('scroll', onScroll)
      ro.disconnect()
    }
  }, [sync])

  // Mouse drag-to-scroll
  useEffect(() => {
    const t = trackRef.current
    if (!t) return undefined
    let active = false
    let moved = false
    let startX = 0
    let startLeft = 0

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      active = true
      moved = false
      startX = e.clientX
      startLeft = t.scrollLeft
    }
    const move = (e) => {
      if (!active) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) > 5) {
        moved = true
        t.classList.add('is-dragging')
        window.getSelection()?.removeAllRanges()
      }
      if (moved) t.scrollLeft = startLeft - dx
    }
    const up = () => {
      if (!active) return
      active = false
      if (moved) {
        t.classList.remove('is-dragging')
        const step = stepSize()
        t.scrollTo({ left: Math.round(t.scrollLeft / step) * step, behavior: reduce ? 'auto' : 'smooth' })
        // keep `moved` true until the click that follows this pointerup has been swallowed
        setTimeout(() => {
          moved = false
        }, 0)
      }
    }
    const click = (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    t.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    t.addEventListener('click', click, true)
    return () => {
      t.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      t.removeEventListener('click', click, true)
    }
  }, [reduce, stepSize])

  const scrollByStep = (dir) =>
    trackRef.current?.scrollBy({ left: dir * stepSize(), behavior: reduce ? 'auto' : 'smooth' })

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return // let links inside handle their own keys
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollByStep(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollByStep(-1)
    }
  }

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className="container projects__layout">
      <div className="projects__intro">
        {header}
        <div className="gallery-controls">
          <button type="button" className="round-btn" onClick={() => scrollByStep(-1)} disabled={edge.start} aria-label="Previous projects">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className="round-btn" onClick={() => scrollByStep(1)} disabled={edge.end} aria-label="Next projects">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <span className="gallery-controls__count" aria-live="polite">
            <b>{pad(index + 1)}</b> / {pad(items.length)}
          </span>
          <span className="gallery-controls__track" aria-hidden="true">
            <span ref={thumbRef} className="gallery-controls__thumb" />
          </span>
        </div>
      </div>

      <div
        ref={trackRef}
        className="gallery"
        tabIndex={0}
        role="region"
        aria-label="Featured projects. Scroll sideways, drag, or use the left and right arrow keys."
        onKeyDown={onKeyDown}
      >
        <ul className="gallery__list">
          {items.map((p, i) => (
            <motion.li
              key={p.slug}
              className="gallery__item"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: Math.min(i, 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
