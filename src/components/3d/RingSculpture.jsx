import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../hooks/useTheme'

/**
 * Interlocking gold & silver ring sculpture.
 * Every ring sits in its own tilted orbit and spins at its own slow speed; the whole
 * piece floats and leans gently toward the pointer (damped, never snapping).
 * Materials are fully metallic, so the look comes from the studio environment
 * reflected in polished gold and silver.
 */

const GOLD = { color: '#dcae58', metalness: 1, roughness: 0.17, envMapIntensity: 1.5 }
const GOLD_DEEP = { color: '#b9893a', metalness: 1, roughness: 0.22, envMapIntensity: 1.4 }
const SILVER = { color: '#e9ebef', metalness: 1, roughness: 0.1, envMapIntensity: 1.6 }

// Dark mode: the gold parts become the original indigo / violet metal, silver stays silver.
const INDIGO = { color: '#8c99ff', metalness: 1, roughness: 0.17, envMapIntensity: 1.5 }
const VIOLET = { color: '#a98bff', metalness: 1, roughness: 0.22, envMapIntensity: 1.4 }
const PALETTES = {
  light: { GOLD, GOLD_DEEP, SILVER },
  dark: { GOLD: INDIGO, GOLD_DEEP: VIOLET, SILVER },
}

/** Rotates its children around one local axis at a constant, slow speed. */
function Spin({ speed, axis = 'z', phase = 0, reduced, children }) {
  const ref = useRef()
  useLayoutEffect(() => {
    ref.current.rotation[axis] = phase
  }, [axis, phase])
  useFrame((_, delta) => {
    if (!reduced) ref.current.rotation[axis] += delta * speed
  })
  return <group ref={ref}>{children}</group>
}

function Ring({ radius, tube, tilt, material, speed, reduced }) {
  return (
    <group rotation={tilt}>
      <Spin speed={speed} reduced={reduced}>
        <mesh>
          <torusGeometry args={[radius, tube, 64, 220]} />
          <meshStandardMaterial {...material} />
        </mesh>
      </Spin>
    </group>
  )
}

function Orb({ radius, material, orbit, speed, phase, tilt, reduced }) {
  return (
    <group rotation={tilt}>
      <Spin speed={speed} phase={phase} reduced={reduced}>
        <mesh position={[orbit, 0, 0]}>
          <sphereGeometry args={[radius, 64, 64]} />
          <meshStandardMaterial {...material} />
        </mesh>
      </Spin>
    </group>
  )
}

const T_GOLD = [1.15, 0.25, 0.35]
const T_ORBIT = [-0.25, 0.95, 1.2]
const T_SILVER = [0.45, -0.85, 0.1]

export default function RingSculpture({ pointer, reduced }) {
  const P = PALETTES[useTheme()]
  const root = useRef()
  const lean = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    lean.current.x = THREE.MathUtils.damp(lean.current.x, pointer.current.x, 2.2, delta)
    lean.current.y = THREE.MathUtils.damp(lean.current.y, pointer.current.y, 2.2, delta)
    root.current.rotation.y = t * 0.09 + lean.current.x * 0.35
    root.current.rotation.x = Math.sin(t * 0.22) * 0.08 - lean.current.y * 0.22
  })

  return (
    <Float
      speed={reduced ? 0 : 1.1}
      rotationIntensity={reduced ? 0 : 0.12}
      floatIntensity={reduced ? 0 : 0.55}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={root} rotation={reduced ? [0.2, 0.5, 0] : [0, 0, 0]}>
        <Ring radius={1.85} tube={0.15} tilt={T_GOLD} material={P.GOLD} speed={0.1} reduced={reduced} />
        <Ring radius={1.62} tube={0.11} tilt={T_SILVER} material={P.SILVER} speed={-0.14} reduced={reduced} />
        <Ring radius={2.3} tube={0.045} tilt={T_ORBIT} material={P.GOLD_DEEP} speed={0.07} reduced={reduced} />
        <Ring radius={1.05} tube={0.17} tilt={[1.5, 0.15, -0.55]} material={P.SILVER} speed={0.18} reduced={reduced} />
        <Ring radius={2.05} tube={0.03} tilt={[0.9, 0.2, -0.6]} material={P.SILVER} speed={-0.09} reduced={reduced} />

        {/* Spheres orbiting along three of the rings, at different depths and speeds */}
        <Orb radius={0.46} material={P.SILVER} orbit={1.85} speed={0.16} phase={0.8} tilt={T_GOLD} reduced={reduced} />
        <Orb radius={0.19} material={P.GOLD} orbit={2.3} speed={-0.2} phase={2.4} tilt={T_ORBIT} reduced={reduced} />
        <Orb radius={0.12} material={P.GOLD} orbit={1.62} speed={0.26} phase={4.1} tilt={T_SILVER} reduced={reduced} />
      </group>
    </Float>
  )
}
