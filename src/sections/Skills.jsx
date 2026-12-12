import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillCategories, skills } from '../data/skills'
import SectionTitle from '../components/SectionTitle'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'

const FILTERS = ['All', ...skillCategories]

export default function Skills() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => (filter === 'All' ? skills : skills.filter((s) => s.category === filter)), [filter])

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionTitle eyebrow="Skills" title={'Tools I use to bring\nideas to *life.*'}>
          A focused toolkit across back end, mobile, data, front end and everyday tooling.
        </SectionTitle>

        <Reveal className="filters" role="group" aria-label="Filter skills by category" y={20}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter${filter === f ? ' is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {filter === f && <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="filter__text">{f}</span>
            </button>
          ))}
        </Reveal>

        <h3 id="skills-heading" className="sr-only">
          Skills — {filter}
        </h3>
        <motion.ul className="skills__grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((skill, i) => {
              const Icon = skill.icon
              return (
                <motion.li
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="skill-card" max={5}>
                    <span className="skill-card__icon">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="skill-card__cat">{skill.category}</span>
                    <h4 className="skill-card__name">{skill.name}</h4>
                    <p className="skill-card__desc">{skill.description}</p>
                  </TiltCard>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
