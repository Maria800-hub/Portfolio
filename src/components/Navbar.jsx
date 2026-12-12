import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import site from '../config/site'
import Button from './Button'
import SocialLinks from './SocialLinks'
import ThemeToggle from './ThemeToggle'
import useGoToSection from '../hooks/useGoToSection'

const MENU_ORIGIN = '92% 36px'

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname } = useLocation()
  const goTo = useGoToSection()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  // Soft shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view (home route only)
  useEffect(() => {
    if (pathname !== '/') {
      setActive('')
      return undefined
    }
    const els = site.nav.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (!els.length) return undefined
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll + ESC to close, only while the mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  const handleNav = (e, id) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    // let the menu release the body scroll lock before scrolling
    setTimeout(() => goTo(id), wasOpen ? 60 : 0)
  }

  return (
    <>
      <motion.header
        className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav__inner">
          <Link to="/" className="nav__logo" onClick={(e) => handleNav(e, 'home')} aria-label={`${site.name} — home`}>
            <span className="nav__mark gold-text" aria-hidden="true">
              {site.initials}
            </span>
            <span className="nav__brand">
              <span className="nav__name">{site.name}</span>
              <span className="nav__role">{site.navRole}</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            <ul>
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    className={active === item.id ? 'is-active' : ''}
                    aria-current={active === item.id ? 'true' : undefined}
                  >
                    <span className="nav__link-text">{item.label}</span>
                    {active === item.id && (
                      <motion.span layoutId="nav-underline" className="nav__underline" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <ThemeToggle />
            <div className="nav__cta">
              <Button section="contact" small>
                Let&apos;s Talk
              </Button>
            </div>
            <button
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <motion.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: `circle(0% at ${MENU_ORIGIN})` }}
            animate={{ clipPath: `circle(160% at ${MENU_ORIGIN})` }}
            exit={{ clipPath: `circle(0% at ${MENU_ORIGIN})` }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="menu__list">
                {site.nav.map((item, i) => (
                  <li key={item.id} className="menu__item">
                    <motion.a
                      href={item.id === 'home' ? '/' : `/#${item.id}`}
                      onClick={(e) => handleNav(e, item.id)}
                      className={active === item.id ? 'is-active' : ''}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%', transition: { duration: 0.25 } }}
                      transition={{ duration: 0.8, delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="menu__num">0{i + 1}</span>
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="menu__footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.8, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <SocialLinks />
              <p>{site.tagline}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
