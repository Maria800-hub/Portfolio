import { ArrowUp } from 'lucide-react'
import site from '../config/site'
import SocialLinks from './SocialLinks'
import { scrollToId } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{site.name}</p>
          <p className="footer__tagline">{site.tagline}</p>
        </div>

        <SocialLinks className="footer__socials" showLabels />

        <button type="button" className="footer__top" onClick={() => scrollToId('home')} aria-label="Back to top">
          <span>Back to top</span>
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="container footer__legal">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Built with React, Three.js and Framer Motion.</p>
      </div>
    </footer>
  )
}
