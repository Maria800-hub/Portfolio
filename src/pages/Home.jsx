import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Services from '../sections/Services'
import Contact from '../sections/Contact'

export default function Home({ ready }) {
  return (
    <main id="main">
      <Hero ready={ready} />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Services />
      <Contact />
    </main>
  )
}
