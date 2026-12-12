import { ArrowRight, BookOpen, Braces, Lightbulb, Users } from 'lucide-react'
import site from '../config/site'
import { skills } from '../data/skills'
import useGoToSection from '../hooks/useGoToSection'
import Reveal from '../components/Reveal'
import Ribbon from '../components/Ribbon'
import TextReveal from '../components/TextReveal'

const valueIcons = [Braces, Lightbulb, Users, BookOpen]
const featured = skills.filter((s) => s.featured)

export default function About() {
  const goTo = useGoToSection()

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <Ribbon />
      <div className="container about__grid">
        <div className="about__title">
          <Reveal as="p" className="eyebrow" y={14}>
            About Me
          </Reveal>
          <h2 id="about-title" className="about__heading">
            <TextReveal as="span" text={site.about.heading} stagger={0.08} amount={0.4} />
          </h2>
        </div>

        <div className="about__copy">
          {site.about.paragraphs.map((p, i) => (
            <Reveal as="p" className="about__text" key={i} delay={i * 0.08}>
              {p}
            </Reveal>
          ))}
          <ul className="values">
            {site.about.values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length]
              return (
                <Reveal as="li" className="value" key={v} delay={0.1 + i * 0.06} y={16}>
                  <Icon size={15} aria-hidden="true" />
                  {v}
                </Reveal>
              )
            })}
          </ul>
        </div>

        <Reveal as="aside" className="about__card" delay={0.1} y={30} aria-label="Key skills">
          <div className="about__card-head">
            <h3>My Skills</h3>
            <a
              href="/#skills"
              className="text-link"
              onClick={(e) => {
                e.preventDefault()
                goTo('skills')
              }}
            >
              View All <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <ul className="mini-skills">
            {featured.map((s) => {
              const Icon = s.icon
              return (
                <li key={s.name}>
                  <span className="mini-skills__icon">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="mini-skills__name">{s.name}</span>
                  <span className="mini-skills__cat">{s.category}</span>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
