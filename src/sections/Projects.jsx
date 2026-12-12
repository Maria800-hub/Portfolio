import { projects } from '../data/projects'
import ProjectGallery from '../components/ProjectGallery'
import Reveal from '../components/Reveal'
import TextReveal from '../components/TextReveal'

/** Featured projects: intro + controls on the left, a draggable gallery on the right. */
export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <ProjectGallery
        items={projects}
        header={
          <>
            <Reveal as="p" className="eyebrow" y={14}>
              My Work
            </Reveal>
            <h2 id="projects-title" className="projects__title">
              <TextReveal as="span" text="Featured *Projects*" />
            </h2>
            <Reveal as="p" className="projects__lead" delay={0.1} y={18}>
              A selection of my recent work. Each project reflects my passion for building useful and beautiful applications.
            </Reveal>
          </>
        }
      />
    </section>
  )
}
