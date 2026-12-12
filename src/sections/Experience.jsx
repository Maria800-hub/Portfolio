import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience } from '../data/experience'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 })

  return (
    <section id="experience" className="section experience" aria-labelledby="exp-heading">
      <div className="container">
        <SectionTitle eyebrow="Experience" title={'The path\nso *far.*'}>
          Roles, teams and technologies that shaped how I work.
        </SectionTitle>
        <h3 id="exp-heading" className="sr-only">
          Experience timeline
        </h3>

        <ol ref={ref} className="timeline">
          <span className="timeline__line" aria-hidden="true">
            <motion.span className="timeline__progress" style={{ scaleY: draw }} />
          </span>

          {experience.map((item) => (
            <li className="timeline__item" key={item.id}>
              <Reveal className="timeline__period" y={20}>
                {item.period}
              </Reveal>
              <motion.span
                className="timeline__dot"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              />
              <Reveal className="timeline__card" y={36} delay={0.05}>
                <h4 className="timeline__role">{item.role}</h4>
                <p className="timeline__org">{item.organization}</p>
                <p className="timeline__desc">{item.description}</p>
                <ul className="chips" aria-label="Technologies">
                  {item.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
