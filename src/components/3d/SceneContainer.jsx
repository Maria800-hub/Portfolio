import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ErrorBoundary from '../ErrorBoundary'
import SceneFallback from './SceneFallback'
import useMediaQuery from '../../hooks/useMediaQuery'
import { isWebGLAvailable } from '../../lib/webgl'

// The whole three.js stack is loaded lazily so it never blocks first paint.
const Scene = lazy(() => import('./Scene'))

/**
 * Wraps the 3D canvas with: WebGL detection, an error boundary + CSS fallback,
 * lazy loading, device-aware settings and pause-when-offscreen behaviour.
 */
export default function SceneContainer({ ready }) {
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(true)
  const [canvasReady, setCanvasReady] = useState(false)

  const lite = useMediaQuery('(max-width: 767px)')
  const coarse = useMediaQuery('(pointer: coarse)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const webgl = useMemo(() => isWebGLAvailable(), [])

  // Stop rendering while the hero is scrolled out of view.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className="scene" aria-hidden="true">
      {!webgl ? (
        <SceneFallback />
      ) : (
        <ErrorBoundary fallback={<SceneFallback />}>
          <Suspense fallback={null}>
            <motion.div
              className="scene__canvas"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={ready && canvasReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Scene
                lite={lite}
                coarse={coarse}
                reduced={reduced}
                active={visible}
                onReady={() => setCanvasReady(true)}
              />
            </motion.div>
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  )
}
