import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Decorative silk ribbon (gold + silver) that drifts very slightly as you scroll past.
 * Pure SVG, so it costs nothing to render.
 */
export default function Ribbon({ className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [36, -36])

  return (
    <div ref={ref} className={`ribbon ${className}`} aria-hidden="true">
      <motion.svg style={{ y }} viewBox="0 0 520 420" role="presentation" focusable="false">
        <defs>
          <linearGradient id="rb-silver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor="#d8d9dc" />
            <stop offset="0.6" stopColor="#f6f6f7" />
            <stop offset="1" stopColor="#bfc2c7" />
          </linearGradient>
          <linearGradient id="rb-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8f6a22" />
            <stop offset="0.3" stopColor="#e8d4a0" />
            <stop offset="0.55" stopColor="#b58a3c" />
            <stop offset="0.8" stopColor="#f3e3b3" />
            <stop offset="1" stopColor="#9a7229" />
          </linearGradient>
        </defs>
        <path d="M0 110 C 90 130 160 225 220 300 C 262 350 320 396 400 420 L 0 420 Z" fill="url(#rb-silver)" />
        <path
          d="M0 188 C 72 188 132 250 192 322 C 232 368 292 406 346 420 L 272 420 C 220 396 168 358 118 308 C 70 260 38 238 0 236 Z"
          fill="url(#rb-gold)"
        />
        <path d="M0 150 C 80 160 150 240 214 314" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2" />
      </motion.svg>
    </div>
  )
}
