import { useCallback, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const handleLoaded = useCallback(() => setLoaded(true), [])

  return (
    // reducedMotion="user" makes Framer Motion honour prefers-reduced-motion everywhere
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollManager ready={loaded} />

      <AnimatePresence>{!loaded && <LoadingScreen key="loader" onComplete={handleLoaded} />}</AnimatePresence>

      <Navbar ready={loaded} />

      <Routes>
        <Route path="/" element={<Home ready={loaded} />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </MotionConfig>
  )
}
