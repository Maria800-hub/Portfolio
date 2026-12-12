import Reveal from './Reveal'
import TextReveal from './TextReveal'

/** Consistent section header: small gold-diamond label, serif title, optional lead text.
 *  Wrap words in *asterisks* in `title` for the gold treatment. */
export default function SectionTitle({ eyebrow, title, children }) {
  return (
    <header className="section-title">
      <Reveal as="p" className="eyebrow" y={14}>
        {eyebrow}
      </Reveal>
      <TextReveal as="h2" className="section-title__text" text={title} />
      {children && (
        <Reveal as="p" className="section-title__lead" delay={0.12} y={20}>
          {children}
        </Reveal>
      )}
    </header>
  )
}
