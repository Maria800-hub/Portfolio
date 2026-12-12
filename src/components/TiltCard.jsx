import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import useMediaQuery from '../hooks/useMediaQuery'

/**
 * 3D tilt + cursor-following glow. Disabled on touch devices and for users who
 * prefer reduced motion. Children can use `transform: translateZ()` for depth.
 */
export default function TiltCard({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20, mass: 0.6 })
  const sry = useSpring(ry, { stiffness: 200, damping: 20, mass: 0.6 })

  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  const enabled = finePointer && !reduce

  const onMove = (e) => {
    if (!enabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    ref.current.style.setProperty('--mx', `${px * 100}%`)
    ref.current.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      <span className="tilt__glow" aria-hidden="true" />
      {children}
    </motion.div>
  )
}
