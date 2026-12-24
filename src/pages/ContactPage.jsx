import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ContactFinalSection,
  ContactFormSection,
  ContactHeroSection,
  ContactMethodsSection,
  ContactNextStepsSection,
} from '../components/sections/ContactSections'

export function ContactPage() {
  const { hash } = useLocation()

  useEffect(() => {
    const items = document.querySelectorAll('.contact-page [data-contact-reveal]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

      items.forEach((item) => observer.observe(item))
      return () => observer.disconnect()
    }

    return undefined
  }, [])

  useEffect(() => {
    if (hash !== '#project-enquiry') return undefined

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('project-enquiry')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <div className="contact-page">
      <ContactHeroSection />
      <ContactFormSection />
      <ContactNextStepsSection />
      <ContactMethodsSection />
      <ContactFinalSection />
    </div>
  )
}
