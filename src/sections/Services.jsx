import { services } from '../data/services'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'

function ServiceCard({ service, index }) {
  const Icon = service.icon
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Reveal as="li" delay={(index % 3) * 0.08} y={40}>
      <article className="service" onPointerMove={onMove}>
        <span className="service__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="service__icon">
          <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="service__title">{service.title}</h3>
        <p className="service__desc">{service.description}</p>
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionTitle eyebrow="Services" title={'How I can\n*help you.*'}>
          End-to-end development, from the first screen to the last database query.
        </SectionTitle>
        <h3 id="services-title" className="sr-only">
          Services offered
        </h3>
        <ul className="services__grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
