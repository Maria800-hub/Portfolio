import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import useGoToSection from '../hooks/useGoToSection'

/**
 * One button component for every CTA. Pass exactly one of:
 *   section="contact"  → smooth-scrolls to a home-page section (works from any route)
 *   to="/projects/x"   → client-side route link
 *   href="https://…"   → regular / external link
 *   (none)             → <button>, use onClick
 */
export default function Button({
  children,
  variant = 'primary', // 'primary' | 'ghost'
  icon: Icon = ArrowUpRight,
  section,
  to,
  href,
  onClick,
  small = false,
  className = '',
  ...rest
}) {
  const goTo = useGoToSection()
  const cls = `btn btn--${variant}${small ? ' btn--sm' : ''} ${className}`
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <Icon size={small ? 14 : 16} />
        <Icon size={small ? 14 : 16} />
      </span>
    </>
  )

  let el
  if (section) {
    el = (
      <a
        href={section === 'home' ? '/' : `/#${section}`}
        className={cls}
        onClick={(e) => {
          e.preventDefault()
          goTo(section)
          onClick?.(e)
        }}
        {...rest}
      >
        {inner}
      </a>
    )
  } else if (to) {
    el = (
      <Link to={to} className={cls} onClick={onClick} {...rest}>
        {inner}
      </Link>
    )
  } else if (href) {
    const external = /^https?:/i.test(href)
    el = (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  } else {
    el = (
      <button type="button" className={cls} onClick={onClick} {...rest}>
        {inner}
      </button>
    )
  }

  return el
}
