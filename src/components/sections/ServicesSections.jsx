import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ServiceDetailMotionGraphic } from '../motion-graphics/ServiceDetailMotionGraphic'
import { ServicesMotion } from '../motion-graphics/ServicesMotion'
import './ServicesSections.css'
import './ServicesPageRedesign.css'

const serviceSpecs = [
  {
    number: '01',
    title: 'AI Agents',
    motion: 'agents',
    headline: 'AI Agents That Move Work Forward.',
    description: 'Our AI agent development creates task-focused agents that understand requests, retrieve relevant information, and carry out useful work with less manual effort.',
    capabilities: ['Customer support agents', 'Lead qualification and follow-ups', 'Knowledge retrieval', 'Task execution and routing'],
  },
  {
    number: '02',
    title: 'Agentic AI',
    motion: 'agentic',
    headline: 'Systems That Can Reason Through the Work.',
    description: 'Design goal-oriented AI systems that plan multi-step tasks, use connected tools, and adapt their actions within defined boundaries.',
    capabilities: ['Multi-step task planning', 'Tool and API orchestration', 'Goal-oriented workflows', 'Human approval and control'],
  },
  {
    number: '03',
    title: 'AI Assistants',
    motion: 'assistants',
    headline: 'Give Your Team a Smarter Way to Work.',
    description: 'Our AI chatbot development and assistants help employees and customers find information, answer questions, and complete everyday work using relevant business context.',
    capabilities: ['Internal knowledge assistants', 'Customer-facing assistants', 'Document question answering', 'Context-aware guidance'],
  },
  {
    number: '04',
    title: 'Smart Workflows',
    motion: 'workflows',
    headline: 'Connect the Work. Not Just the Tools.',
    description: 'Workflow automation connects the apps, teams, and processes your business already relies on so information moves smoothly from one step to the next.',
    capabilities: ['Cross-platform integrations', 'Event-based workflows', 'Data synchronization', 'Notifications and routing'],
  },
  {
    number: '05',
    title: 'Process Automation',
    motion: 'automation',
    headline: 'Remove the Repetition. Keep the Control.',
    description: 'Business process automation makes recurring work more dependable with clear rules, handoffs, error handling, and visibility at every stage.',
    capabilities: ['Repetitive process automation', 'Approvals and handoffs', 'Data entry and updates', 'Exception handling'],
  },
  {
    number: '06',
    title: 'Intelligent Tasks',
    motion: 'intelligent-tasks',
    headline: 'Small Tasks. Meaningful Time Back.',
    description: 'Use AI to handle defined, repetitive tasks such as extracting information, categorizing requests, summarizing documents, and preparing structured outputs.',
    capabilities: ['Document extraction', 'Data classification', 'Content summarization', 'Repetitive task assistance'],
  },
  {
    number: '07',
    title: 'Business Systems',
    motion: 'business-systems',
    headline: 'A Better Foundation for Everyday Operations.',
    description: 'Build connected business systems that bring important information, internal processes, and team activities into a more organized working environment.',
    capabilities: ['Internal management systems', 'Operational dashboards', 'Data and process organization', 'Role-based workflows'],
  },
  {
    number: '08',
    title: 'Custom Platforms',
    motion: 'custom-platforms',
    headline: 'Software Designed Around Your Business.',
    description: 'Create purpose-built platforms that match your business model, customer experience, and operational requirements instead of forcing your processes into a generic tool.',
    capabilities: ['Customer and membership portals', 'Admin and management platforms', 'Booking and service platforms', 'Business-specific applications'],
  },
  {
    number: '09',
    title: 'AI-Powered Apps',
    motion: 'ai-apps',
    headline: 'Turn Useful AI Into Something People Can Use.',
    description: 'Build practical applications that combine intuitive interfaces, business data, AI capabilities, and integrations to solve specific real-world problems.',
    capabilities: ['AI-powered web applications', 'AI features in existing products', 'Intelligent search and recommendations', 'Connected application experiences'],
  },
]

const finalServices = serviceSpecs.map((service) => ({
  ...service,
  displayNumber: service.number,
}))

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.1, rootMargin: '0px 0px -8% 0px' })

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

function ServiceDetail({ service }) {
  return (
    <article className="service-entry" id={`service-${service.number}`} aria-labelledby={`service-${service.number}-title`} data-reveal>
      <div className="service-entry__copy">
        <div className="service-entry__eyebrow">
          <span className="service-entry__number">{service.number}</span>
          <span>{service.title}</span>
        </div>
        <h2 id={`service-${service.number}-title`}>{service.headline}</h2>
        <p className="service-entry__intro">{service.description}</p>
        <div className="service-entry__capabilities">
          <h3>What this includes</h3>
          <ul>{service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
        </div>
        <Link className="services-text-link" to="/contact">
          Discuss {service.title} <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <ServiceDetailMotionGraphic service={service.motion} serviceName={service.title} />
    </article>
  )
}

export function ServicesPageContent() {
  useReveal()
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined

    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frame = window.requestAnimationFrame(() => {
      const targetTop = target.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top: targetTop, behavior: reduceMotion ? 'auto' : 'smooth' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container services-hero__inner" data-reveal>
          <div className="services-hero__content">
            <span className="services-kicker">AUTOMATEMIND / SERVICES</span>
            <h1>AI agent development,<br /><em>automation built around work.</em></h1>
            <p>Practical AI agent, chatbot, workflow automation, and custom software services for businesses ready to work better.</p>
            <div className="services-hero__actions">
              <a className="services-mobile-action" href="#services-catalogue">Explore all 9 services <span>↓</span></a>
            </div>
          </div>
          <div className="services-hero__visual capability-section__visual">
            <ServicesMotion />
          </div>
        </div>
        <div className="services-marquee"><div>{[...finalServices, ...finalServices].map((service, index) => <a href={`#service-${service.displayNumber}`} key={`${service.title}-${index}`}><span>{service.displayNumber}</span>{service.title} <b aria-hidden="true">↗</b></a>)}</div></div>
      </section>

      <section className="services-catalogue" id="services-catalogue">
        <div className="container">
          <header className="services-catalogue__heading" data-reveal>
            <div><span className="services-kicker">OUR SERVICES</span><h2>What we<br /><em>do best.</em></h2></div>
            <p>Explore each service to understand where AutomateMind can help your business.</p>
          </header>
          <nav className="services-selector" aria-label="Services list" data-reveal>{finalServices.map((service) => <a href={`#service-${service.displayNumber}`} key={service.title}><span>{service.displayNumber}</span>{service.title}<b aria-hidden="true">↘</b></a>)}</nav>
          <div className="services-details">{serviceSpecs.map((service) => <ServiceDetail service={service} key={service.title} />)}</div>
        </div>
      </section>

      <section className="services-bottom"><div className="container" data-reveal><span className="services-kicker">READY WHEN YOU ARE</span><h2>Find the right<br /><em>service for the work.</em></h2><Link to="/contact">Start a conversation <span>↗</span></Link></div></section>
    </div>
  )
}
