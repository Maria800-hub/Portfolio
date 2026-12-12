import { motion } from 'framer-motion'

/** Fade + rise into view once. `as` lets you pick the HTML tag (div, p, li, ...). */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 40,
  duration = 0.9,
  amount = 0.2,
  className = '',
  ...rest
}) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
