import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

/**
 * Compact white project card (used in the featured gallery).
 * The title link is "stretched" over the whole card (see .pcard__link::after), so the whole
 * card is one big link with a single tab stop; the gallery cancels that click after a drag.
 */
export default function ProjectCard({ project }) {
  const url = `/projects/${project.slug}`

  return (
    <article className="pcard">
      <div className="pcard__media">
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} preview`}
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>

      <div className="pcard__body">
        <div className="pcard__head">
          <div>
            <h3 className="pcard__title">
              <Link to={url} className="pcard__link" draggable={false}>
                {project.title}
              </Link>
            </h3>
            <p className="pcard__cat">{project.category}</p>
          </div>
          <span className="pcard__arrow" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <p className="pcard__desc">{project.description}</p>

        <ul className="chips" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
