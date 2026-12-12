import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import site from '../config/site'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import SceneContainer from '../components/3d/SceneContainer'

const ease = [0.16, 1, 0.3, 1]

/**
 * Editorial hero: copy on the left; on the right the portrait and the gold & silver
 * ring sculpture share one "stage" so they read as a single composition.
 */
export default function Hero({ ready }) {
  const fade = (delay, y = 22) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.9, delay, ease },
  })
  // Masked slide-up for the name (the mask is the overflow:hidden wrapper)
  const rise = (delay) => ({
    initial: { y: '115%' },
    animate: { y: ready ? '0%' : '115%' },
    transition: { duration: 1.1, delay, ease },
  })

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          {site.availability && (
            <motion.p className="hero__badge" {...fade(0.15, 12)}>
              <span className="hero__dot" aria-hidden="true" />
              {site.availability}
            </motion.p>
          )}

          <h1 className="hero__title">
            <motion.span className="hero__hi" {...fade(0.25, 14)}>
              {site.hero.greeting}
            </motion.span>
            <span className="hero__name">
              <span className="hero__mask">
                <motion.span className="hero__word" {...rise(0.35)}>
                  {site.firstName}
                </motion.span>
              </span>{' '}
              <span className="hero__mask">
                <motion.span className="hero__word gold-text" {...rise(0.47)}>
                  {site.lastName}
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p className="hero__role" {...fade(0.7, 14)}>
            {site.role}
          </motion.p>
          <motion.p className="hero__intro" {...fade(0.82)}>
            {site.hero.description}
          </motion.p>

          <motion.div className="hero__cta" {...fade(0.95)}>
            <Button section="projects" icon={ArrowRight}>
              Explore My Work
            </Button>
            <Button href={site.cv} download variant="ghost" icon={Download}>
              Download CV
            </Button>
          </motion.div>

          <motion.div className="hero__meta" {...fade(1.1, 14)}>
            <SocialLinks className="hero__socials" />
            <span className="hero__divider" aria-hidden="true" />
            <span className="hero__loc">
              <MapPin size={15} aria-hidden="true" />
              {site.location}
            </span>
          </motion.div>
        </div>

        <div className="hero__stage">
          <div className="hero__halo" aria-hidden="true" />

          <motion.figure
            className="hero__portrait"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 1.3, delay: 0.3, ease }}
          >
            <img src={site.portrait} alt={site.portraitAlt} width="600" height="756" decoding="async" fetchpriority="high" />
          </motion.figure>

          <SceneContainer ready={ready} />

          <motion.p
            className="hero__script"
            aria-hidden="true"
            initial={{ opacity: 0, rotate: -12 }}
            animate={ready ? { opacity: 1, rotate: -8 } : { opacity: 0, rotate: -12 }}
            transition={{ duration: 1, delay: 1.4, ease }}
          >
            {site.hero.script.split('\n').map((l) => (
              <span key={l}>{l}</span>
            ))}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
