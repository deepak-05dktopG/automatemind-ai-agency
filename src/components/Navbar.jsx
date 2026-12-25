import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { navItems, serviceData, solutionData } from '../data/siteData'
import { AgencyName } from './AgencyName'
import './Navbar.css'

const subscribeToClient = () => () => {}
const getClientPortalSnapshot = () => true
const getServerPortalSnapshot = () => false

const industryAnchors = {
  'Healthcare & Clinics': 'healthcare-clinics',
  'E-commerce & Retail': 'ecommerce-retail',
  'Real Estate': 'real-estate',
  'Education & E-Learning': 'education-elearning',
  'Professional Services': 'professional-services',
  'Manufacturing & Logistics': 'manufacturing-logistics',
  'Hospitality & Travel': 'hospitality-travel',
  'Startups & Small Businesses': 'startups-small-businesses',
}

const serviceAnchors = {
  'Agentic AI': 'service-02',
  'AI Agents': 'service-01',
  'Business Automation': 'service-05',
  'Workflow Automation': 'service-04',
  'Intelligent Process Automation': 'service-05',
}

const solutionAnchors = {
  'Lead Management': 'solution-1',
  'Sales Automation': 'solution-1',
  'Customer Support': 'solution-3',
  'Operations Automation': 'solution-5',
  'Marketing Automation': 'solution-4',
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expandedMenu, setExpandedMenu] = useState(null)
  const portalReady = useSyncExternalStore(
    subscribeToClient,
    getClientPortalSnapshot,
    getServerPortalSnapshot
  )
  const isScrolledRef = useRef(false)
  const headerRef = useRef(null)

  const mobileGroups = {
    Services: serviceData.slice(0, 5).map((item) => item.title),
    Solutions: solutionData.slice(0, 5),
    Industries: Object.keys(industryAnchors).slice(0, 5),
  }

  const createSubmenuPath = (label, item) => {
    const anchor = label === 'Industries'
      ? industryAnchors[item]
      : label === 'Services'
        ? serviceAnchors[item]
        : solutionAnchors[item]
    return `/${label.toLowerCase()}#${anchor}`
  }

  const toggleMobileGroup = (label) => {
    setExpandedMenu((current) => (current === label ? null : label))
  }

  const closeMobileMenu = () => {
    setMenuOpen(false)
    setExpandedMenu(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      const nextIsScrolled = window.scrollY > 12
      if (nextIsScrolled === isScrolledRef.current) return

      isScrolledRef.current = nextIsScrolled
      headerRef.current?.classList.toggle('is-scrolled', nextIsScrolled)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useLayoutEffect(() => {
    headerRef.current?.classList.toggle('is-scrolled', isScrolledRef.current)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return () => {
      document.body.style.overflow = ''
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMobileMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const mobileMenu = (
    <>
      <button className={`mobile-menu-backdrop${menuOpen ? ' open' : ''}`} type="button" aria-label="Close navigation menu" onClick={closeMobileMenu} />
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-head">
          <Link to="/" className="mobile-menu-brand" aria-label="AutomateMind home" onClick={closeMobileMenu}>
            <span className="mobile-menu-logo" aria-hidden="true">
              <img src="/brand-logo.png" alt="" className="brand-img" />
            </span>
            <AgencyName />
          </Link>
          <button type="button" className="mobile-menu-close" aria-label="Close navigation menu" onClick={closeMobileMenu}>
            ×
          </button>
        </div>
        <div className="mobile-menu-body">
          {navItems.map((item) => {
            const items = mobileGroups[item.label]

            if (!items) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `mobile-link${isActive ? ' active' : ''}`}
                  end={item.path === '/'}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              )
            }

            const isExpanded = expandedMenu === item.label

            return (
              <div className={`mobile-group${isExpanded ? ' open' : ''}`} key={item.path}>
                <button
                  type="button"
                  className="mobile-group-toggle"
                  aria-expanded={isExpanded}
                  onClick={() => toggleMobileGroup(item.label)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-group-icon" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                </button>
                <div className="mobile-group-links">
                  {items.map((subItem) => (
                    <NavLink
                      key={subItem}
                      to={createSubmenuPath(item.label, subItem)}
                      className="mobile-sub-link"
                      onClick={closeMobileMenu}
                    >
                      <span>{subItem}</span>
                      <span aria-hidden="true">↗</span>
                    </NavLink>
                  ))}
                  <NavLink to={item.path} className="mobile-sub-link mobile-sub-link--more" onClick={closeMobileMenu}>
                    <span>See More</span>
                    <span aria-hidden="true">↗</span>
                  </NavLink>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mobile-menu-foot">
          <Link to="/contact" className="button primary-button mobile-cta" onClick={closeMobileMenu}>
            <span>Start a Conversation</span>
            <span className="button-arrow">→</span>
          </Link>
          <a className="mobile-menu-email" href="mailto:hello@automatemind.com" onClick={closeMobileMenu}>
            <span>hello@automatemind.com</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  )

  return (
    <>
    <header ref={headerRef} className={`site-header${menuOpen ? ' menu-open' : ''}`}>
      <div className="container nav-wrap">
        <Link to="/" className="brand-mark" aria-label="AutomateMind home">
          <span className="brand-logo" aria-hidden="true">
            <img src="/brand-logo.png" alt="" className="brand-img" />
          </span>
          <AgencyName />
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              end={item.path === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="button primary-button nav-cta">
            <span>Let&apos;s Talk</span>
            <span className="button-arrow">→</span>
          </Link>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

    </header>
    {portalReady ? createPortal(mobileMenu, document.body) : null}
    </>
  )
}
