import { Link } from 'react-router'
import inzoziLogo from '../assets/inzozi-logo-white.png'
import { ADDRESS, EMAIL, PHONE, SOCIAL_LINKS } from '../content/contact'
import { CONTACT_PATH, DEVELOPER, NAV_ITEMS, ORGANISATION } from '../content/site'
import { Logo } from './Logo'
import { Pattern } from './Pattern'
import { RingStrip } from './RingStrip'

const QUICK_LINKS = [{ label: 'Home', path: '/' }, ...NAV_ITEMS, { label: 'Contact', path: CONTACT_PATH }]

export function Footer() {
  return (
    <footer className="site-footer patterned">
      <Pattern tone="white" />
      <RingStrip />
      <div className="wrap footer-columns">
        <div>
          <Logo tone="white" />
          <p className="footer-text">Dedicated to advancing gender equality and women’s empowerment across Africa through innovative programmes, capacity building and sustainable development initiatives.</p>
        </div>
        <div>
          <h2 className="footer-heading">Quick links</h2>
          <nav aria-label="Footer" className="footer-nav footer-nav-wide">
            {QUICK_LINKS.map(({ label, path }) => <Link key={path} to={path} className="footer-link">{label}</Link>)}
          </nav>
        </div>
        <div>
          <h2 className="footer-heading">Follow us</h2>
          <nav aria-label="Social media" className="footer-nav">
            {SOCIAL_LINKS.map(({ name, url }) => <a key={name} href={url} className="footer-link" target="_blank" rel="noopener">{name}</a>)}
          </nav>
        </div>
        <div>
          <h2 className="footer-heading">Contact</h2>
          <div className="footer-nav">
            <a href={`mailto:${EMAIL}`} className="footer-link">{EMAIL}</a>
            <a href={PHONE.link} className="footer-link">{PHONE.display}</a>
            <address className="footer-address">{ADDRESS.map((line) => <span key={line}>{line}</span>)}</address>
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {ORGANISATION}. All rights reserved.</span>
        <a href={DEVELOPER.url} className="footer-credit" target="_blank" rel="noopener">
          <span>Powered by</span>
          <img src={inzoziLogo} alt={DEVELOPER.name} className="footer-credit-logo" width="38" height="56" />
        </a>
      </div>
    </footer>
  )
}
