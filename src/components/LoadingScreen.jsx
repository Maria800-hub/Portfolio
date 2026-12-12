import { useEffect, useRef } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import site from '../config/site'

/**
 * Cinematic intro: initials reveal, a thin progress line and a counter, then the
 * whole screen wipes upward. Waits for web fonts so the hero never flashes unstyled.
 * `onComplete` fires when the wipe begins (so the hero can animate in underneath).
 */
export default function LoadingScreen({ onComplete }) {
  const bar = useRef(null)
  const num = useRef(null)
  const reduce = useReducedMotion()
  const letters = site.initials.split('')

  useEffect(() => {
    document.body.classList.add('is-loading')
    let cancelled = false
    let timer

    const fontsReady =
      document.fonts && document.fonts.ready
        ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))])
        : Promise.resolve()

    const controls = animate(0, 100, {
      duration: reduce ? 0.5 : 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`
        if (num.current) num.current.textContent = String(Math.round(v)).padStart(3, '0')
      },
    })

    Promise.all([controls, fontsReady]).then(() => {
      if (cancelled) return
      timer = setTimeout(() => {
        document.body.classList.remove('is-loading')
        onComplete()
      }, 350)
    })

    return () => {
      cancelled = true
      clearTimeout(timer)
      controls.stop()
      document.body.classList.remove('is-loading')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      className="loader"
      role="status"
      aria-label="Loading"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div className="loader__inner" exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
        <div className="loader__logo" aria-hidden="true">
          {letters.map((l, i) => (
            <span className="loader__mask" key={i}>
              <motion.span
                className="loader__letter"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </div>
        <div className="loader__progress">
          <div className="loader__track">
            <span ref={bar} className="loader__bar" />
          </div>
          <div className="loader__meta">
            <span>Portfolio {new Date().getFullYear()}</span>
            <span ref={num}>000</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
