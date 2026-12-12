import { useEffect, useRef } from 'react'

/**
 * Tracks the pointer across the whole window (normalised to -1…1) in a ref,
 * so the 3D scene can react even though HTML content sits on top of the canvas.
 * Writing to a ref (not state) means zero React re-renders.
 */
export default function usePointerRef(enabled = true) {
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled) {
      pointer.current.x = 0
      pointer.current.y = 0
      return undefined
    }
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])

  return pointer
}
