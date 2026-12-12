import { Fragment } from 'react'
import { motion } from 'framer-motion'

/**
 * Masked word-by-word text reveal.
 *  - Use "\n" in `text` for line breaks.
 *  - Wrap words in *asterisks* to render them in the metallic gold treatment
 *    (works across several words: "*something great.*").
 *  - Pass `animate` (boolean) to control it manually (e.g. after the loader),
 *    otherwise it plays once when scrolled into view.
 * A visually-hidden copy of the text keeps it readable for screen readers.
 */
export default function TextReveal({
  text,
  as = 'div',
  className = '',
  delay = 0,
  stagger = 0.07,
  duration = 1,
  animate,
  amount = 0.3,
}) {
  const Tag = motion[as]
  const plain = text.replace(/\*/g, '')
  const lines = text.split('\n')

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const word = {
    hidden: { y: '115%' },
    show: { y: '0%', transition: { duration, ease: [0.16, 1, 0.3, 1] } },
  }

  const trigger =
    animate === undefined
      ? { whileInView: 'show', viewport: { once: true, amount } }
      : { animate: animate ? 'show' : 'hidden' }

  let gold = false // carries across words/lines so "*a b*" spans several words

  return (
    <Tag className={`tr ${className}`} initial="hidden" variants={container} {...trigger}>
      <span className="sr-only">{plain.replace(/\n/g, ' ')}</span>
      {lines.map((line, li) => (
        <span className="tr__line" key={li} aria-hidden="true">
          {line.split(' ').map((w, wi) => {
            if (w.startsWith('*')) gold = true
            const isGold = gold
            const clean = w.replace(/\*/g, '')
            if (w.endsWith('*')) gold = false
            return (
              <Fragment key={wi}>
                <span className="tr__mask">
                  <motion.span className={`tr__word${isGold ? ' gold-text' : ''}`} variants={word}>
                    {clean}
                  </motion.span>
                </span>{' '}
              </Fragment>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
