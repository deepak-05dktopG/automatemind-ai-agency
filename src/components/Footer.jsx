import { Link } from 'react-router-dom'
import logoImg from '../assets/agency_logo.png'
import { AgencyName } from './AgencyName'
import './Footer.css'

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', path: '/services' },
      { label: 'Solutions', path: '/solutions' },
      { label: 'Industries', path: '/industries' },
    ],
  },
  {
    title: 'The studio',
    links: [
      { label: 'How We Work', path: '/how-we-work' },
      { label: 'About', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__container">
        {/* <section className="site-footer__cta" aria-labelledby="site-footer-title">
          <div className="site-footer__cta-copy">
            <span className="eyebrow">A BETTER WAY TO WORK STARTS WITH A CONVERSATION</span>
            <h2 id="site-footer-title">Let’s make room for <em>better work.</em></h2>
            <p>Tell us what’s getting in the way. We’ll help you explore what could work better.</p>
          </div>
          <Link className="site-footer__cta-link" to="/contact">
            <span>Talk to us</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </section> */}

        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__brand-mark" aria-label="AutomateMind home">
              <span className="site-footer__logo" aria-hidden="true">
                <img src={logoImg} alt="" />
              </span>
              <AgencyName />
            </Link>
            <p>
              Business-first AI, automation, and software—designed around how people work.
            </p>
            <span className="site-footer__brand-note">CURIOUS BY DESIGN. PRACTICAL BY NATURE.</span>
          </div>

          <nav className="site-footer__navigation" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className="site-footer__link-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="site-footer__contact">
            <h3>Say hello</h3>
            <a className="site-footer__email" href="mailto:hello@automatemind.com">
              hello@automatemind.com <span aria-hidden="true">↗</span>
            </a>
            <p>For project enquiries and general questions, send us a note.</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} AutomateMind. All rights reserved.</span>
          <span>Thoughtful technology. Better ways to work.</span>
        </div>
      </div>
    </footer>
  )
}
