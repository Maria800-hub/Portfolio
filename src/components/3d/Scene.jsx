import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import RingSculpture from './RingSculpture'
import usePointerRef from './usePointerRef'

/**
 * R3F canvas for the ring sculpture (a transparent canvas laid over the hero stage).
 *  - `active` pauses the render loop while the hero is off-screen.
 *  - `lite` (phones) lowers the pixel ratio and drops the contact shadow.
 *  - Reflections come from in-scene Lightformers (a small "photo studio"), so no HDR
 *    file is downloaded: fast, offline-safe, and nothing to deploy.
 */
export default function Scene({ lite, reduced, coarse, active, onReady }) {
  const pointer = usePointerRef(!coarse && !reduced)

  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 11], fov: 34, near: 0.1, far: 60 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMappingExposure = 1.05
        onReady?.()
      }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.4} color="#fff7e6" />

      {/* Studio environment: bright soft boxes on a dark surround give metal its contrast */}
      <Environment resolution={512} frames={1}>
        <color attach="background" args={['#2a2823']} />
        <Lightformer form="rect" intensity={7} position={[0, 6, 3]} rotation-x={Math.PI / 2.4} scale={[14, 5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={4.5} position={[-7, 1, 3]} rotation-y={Math.PI / 2.3} scale={[8, 6, 1]} color="#ffe9bd" />
        <Lightformer form="rect" intensity={3.5} position={[7, 0, 2]} rotation-y={-Math.PI / 2.3} scale={[7, 6, 1]} color="#e6edff" />
        <Lightformer form="circle" intensity={5} position={[0, 0, 8]} scale={4} color="#fff4dc" />
        <Lightformer form="rect" intensity={2} position={[0, -6, 2]} rotation-x={-Math.PI / 2.2} scale={[12, 4, 1]} color="#d9d6cc" />
      </Environment>

      <RingSculpture pointer={pointer} reduced={reduced} />

      {!lite && (
        <ContactShadows position={[0, -3.05, 0]} opacity={0.28} scale={9} blur={3.2} far={4.5} resolution={256} color="#6b5a36" />
      )}
    </Canvas>
  )
}
