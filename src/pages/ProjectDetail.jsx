import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, Github, Globe } from 'lucide-react'
import { getNextProject, getProjectBySlug } from '../data/projects'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import TextReveal from '../components/TextReveal'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const imageRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  if (!project) return <NotFound />
  const next = getNextProject(project.slug)

  return (
    <main id="main" className="detail">
      <div className="container">
        <Reveal y={16}>
          <Link to="/#projects" className="detail__back">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
        </Reveal>

        <Reveal as="p" className="eyebrow" y={16} delay={0.05}>
          {project.category}
        </Reveal>
        <h1 className="detail__title">
          <TextReveal as="span" text={project.title} stagger={0.1} />
        </h1>
        <Reveal as="p" className="detail__lead" delay={0.2}>
          {project.description}
        </Reveal>

        <Reveal className="detail__actions" delay={0.3} y={20}>
          {project.live && (
            <Button href={project.live} icon={Globe}>
              Live Project
            </Button>
          )}
          {project.github && (
            <Button href={project.github} variant="ghost" icon={Github}>
              View on GitHub
            </Button>
          )}
        </Reveal>

        <div ref={imageRef} className="detail__hero">
          <motion.img
            src={project.image}
            alt={project.imageAlt || `${project.title} preview`}
            width="1400"
            height="1000"
            style={{ y: imageY, scale: 1.18 }}
          />
        </div>
        <p className="detail__note">Concept illustration of the project, not a screenshot.</p>

        <div className="detail__grid">
          <Reveal as="dl" className="detail__meta">
            <div>
              <dt>Type</dt>
              <dd>{project.kind}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className="chips">
                  {project.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>

          <div className="detail__content">
            <Reveal as="h2" className="detail__h2">
              Overview
            </Reveal>
            <Reveal as="p" className="detail__text" delay={0.05}>
              {project.overview}
            </Reveal>

            <Reveal as="h2" className="detail__h2">
              Key features
            </Reveal>
            <ul className="detail__features">
              {project.features.map((f, i) => (
                <Reveal as="li" key={f} delay={i * 0.06} y={24}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {f}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="detail__next" y={40}>
          <Link to={`/projects/${next.slug}`}>
            <span className="eyebrow">Next project</span>
            <span className="detail__next-title">
              {next.title} <ArrowRight size={36} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </main>
  )
}
