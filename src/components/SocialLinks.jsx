import { Github, Linkedin, Mail } from 'lucide-react'
import site from '../config/site'

const icons = { github: Github, linkedin: Linkedin, email: Mail }

export default function SocialLinks({ className = '', showLabels = false }) {
  return (
    <ul className={`socials ${className}`}>
      {site.socials.map((s) => {
        const Icon = icons[s.id] || Mail
        const external = true
        return (
          <li key={s.id}>
            <a
              href={s.href}
              className="socials__link"
              aria-label={s.label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon size={18} aria-hidden="true" />
              {showLabels && <span>{s.label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
