import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './IndustriesSections.css'

const industries = [
  {
    id: 'healthcare-clinics',
    number: '01',
    name: 'Healthcare & Clinics',
    headline: 'Give Your Care Team More Time for Care.',
    introduction: 'Make everyday patient communication and clinic administration easier to manage, so your team can give more attention to the people in its care.',
    challenges: ['Repetitive patient enquiries', 'Appointment coordination', 'Administrative workload'],
    solutions: ['AI receptionists', 'Appointment enquiry assistance', 'Patient FAQs', 'Administrative workflow automation'],
    value: 'Give your care team more room for patient-facing work while keeping clinical professionals in control of care decisions.',
    note: 'Patient information stays confidential, and AI supports administrative work—not clinical judgement.',
    visualTitle: 'Care coordination',
    visualNodes: ['Patient enquiry', 'Clinic team', 'Appointment', 'Admin workflow'],
  },
  {
    id: 'ecommerce-retail',
    number: '02',
    name: 'E-commerce & Retail',
    headline: 'Turn Customer Questions Into Better Experiences.',
    introduction: 'Help customers find clear product information and give your support team a more consistent way to handle everyday questions.',
    challenges: ['Repetitive product enquiries', 'Order-related questions', 'Fragmented customer workflows'],
    solutions: ['AI product assistants', 'Customer support chatbots', 'Order enquiry workflows', 'Product information automation'],
    value: 'Make product guidance and customer support more consistent while reducing repetitive work across your team.',
    note: 'Order tracking and payment actions depend on the integrations and permissions available to your business.',
    visualTitle: 'Customer experience',
    visualNodes: ['Product details', 'Customer', 'Support team', 'Order enquiry'],
  },
  {
    id: 'real-estate',
    number: '03',
    name: 'Real Estate',
    headline: 'Make Every Property Enquiry Count.',
    introduction: 'Organize incoming enquiries and help your team follow up with prospective buyers, renters, and property owners more consistently.',
    challenges: ['Missed enquiries', 'Repetitive property questions', 'Inconsistent follow-ups'],
    solutions: ['AI lead qualification', 'Property enquiry assistants', 'Viewing request workflows', 'Lead routing and follow-ups'],
    value: 'Help the right enquiry reach the right person sooner, with a clearer and more reliable follow-up process.',
    note: 'Property listings and viewing bookings can be connected when suitable systems and data are available.',
    visualTitle: 'Enquiry pathway',
    visualNodes: ['New enquiry', 'Property team', 'Viewing request', 'Lead follow-up'],
  },
  {
    id: 'education-elearning',
    number: '04',
    name: 'Education & E-Learning',
    headline: 'Make Every Student Interaction Simpler.',
    introduction: 'Make it easier to answer common course and admissions questions while taking repetitive coordination off your team’s plate.',
    challenges: ['Repetitive admission enquiries', 'Course information requests', 'Administrative workload'],
    solutions: ['AI course assistants', 'Admission enquiry handling', 'Student FAQ automation', 'Administrative workflows'],
    value: 'Give learners and applicants clearer answers while helping staff spend less time on routine administration.',
    note: 'Student information should be handled with appropriate privacy and access controls.',
    visualTitle: 'Student support',
    visualNodes: ['Course question', 'Student team', 'Admission query', 'Admin workflow'],
  },
  {
    id: 'professional-services',
    number: '05',
    name: 'Professional Services',
    headline: 'Spend Less Time on Administration.',
    introduction: 'Connect client communication, document handling, and internal processes in practical workflows designed around how your firm works.',
    challenges: ['Repetitive client communication', 'Manual document handling', 'Fragmented internal processes'],
    solutions: ['Client onboarding workflows', 'Document information extraction', 'AI knowledge assistants', 'Enquiry management automation'],
    value: 'Reduce administrative friction and create more time for focused, high-value client work.',
    note: 'Legal, financial, and other high-stakes decisions require appropriate professional review.',
    visualTitle: 'Client workflow',
    visualNodes: ['Client enquiry', 'Client team', 'Documents', 'Knowledge base'],
  },
  {
    id: 'manufacturing-logistics',
    number: '06',
    name: 'Manufacturing & Logistics',
    headline: 'Bring Clarity to Complex Operations.',
    introduction: 'Help operational teams move information, reporting, and coordination through connected workflows that reflect real processes.',
    challenges: ['Disconnected operational information', 'Repetitive reporting', 'Manual coordination'],
    solutions: ['Workflow automation', 'Information processing', 'Reporting assistance', 'System integrations and operational notifications'],
    value: 'Make routine handoffs and reporting more consistent, with information easier for teams to act on.',
    note: 'Inventory, logistics tracking, and equipment connections rely on confirmed data and system integrations.',
    visualTitle: 'Operations flow',
    visualNodes: ['Team update', 'Operations', 'Work report', 'System alert'],
  },
  {
    id: 'hospitality-travel',
    number: '07',
    name: 'Hospitality & Travel',
    headline: 'Create Smoother Guest Experiences.',
    introduction: 'Give guests helpful answers and make recurring communication easier for the people delivering a thoughtful stay or trip.',
    challenges: ['Repetitive guest enquiries', 'Booking questions', 'Manual communication workflows'],
    solutions: ['AI guest assistants', 'Reservation enquiry handling', 'Guest FAQ automation', 'Communication workflows'],
    value: 'Help your team respond more consistently while keeping the guest experience personal.',
    note: 'Reservation changes and confirmations require the appropriate booking-system integration.',
    visualTitle: 'Guest experience',
    visualNodes: ['Guest question', 'Guest team', 'Reservation', 'Helpful answer'],
  },
  {
    id: 'startups-small-businesses',
    number: '08',
    name: 'Startups & Small Businesses',
    headline: 'Build Smarter From Day One.',
    introduction: 'Start with the work that matters most, then build practical systems that can grow alongside your business.',
    challenges: ['Limited team capacity', 'Repetitive tasks', 'Disconnected tools and growing operational complexity'],
    solutions: ['AI voice agents and website chatbots', 'Workflow automation', 'Custom websites and business applications', 'Tailored software platforms'],
    value: 'Choose practical, scalable improvements that match your priorities, team, and available resources.',
    note: 'Start with a focused solution and expand it as your business and requirements evolve.',
    visualTitle: 'A connected business',
    visualNodes: ['New enquiry', 'Small team', 'Daily tasks', 'Business tools'],
  },
]

const capabilities = [
  {
    name: 'AI Voice Agents',
    description: 'Support incoming conversations and recurring voice enquiries with an assistant shaped around your workflow.',
    href: '/services#service-01',
  },
  {
    name: 'AI Chatbots',
    description: 'Give customers and teams a useful way to find answers and handle common questions.',
    href: '/services#service-03',
  },
  {
    name: 'Smart Workflows',
    description: 'Connect handoffs, tools, and routine steps into a more coherent process.',
    href: '/services#service-04',
  },
  {
    name: 'Intelligent Tasks',
    description: 'Use AI to assist with defined work such as extracting, classifying, and summarizing information.',
    href: '/services#service-06',
  },
  {
    name: 'Business Systems',
    description: 'Organize the information and everyday operations your team relies on.',
    href: '/services#service-07',
  },
  {
    name: 'Custom Platforms',
    description: 'Build purpose-designed software around your business processes and customer experience.',
    href: '/services#service-08',
  },
  {
    name: 'AI-Powered Apps',
    description: 'Bring useful AI capabilities into an application designed for real people and real work.',
    href: '/services#service-09',
  },
]

const industryNavigation = industries.map(({ id, number, name }) => ({ id, number, name }))

function useIndustryPageMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealItems = document.querySelectorAll('.industries-page [data-industry-reveal]')

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

function IndustryNetworkGraphic({ industry }) {
  return (
    <figure className="industries-network">
      <svg
        className="industries-network__drawing"
        viewBox="0 0 560 420"
        role="img"
        aria-label={`${industry.name} workflow illustration connecting ${industry.visualNodes.join(', ').toLowerCase()}`}
      >
        <path className="industries-network__orbit" d="M280 48c108 0 194 73 194 164s-86 164-194 164S86 303 86 212 172 48 280 48Z" />
        <path className="industries-network__connection" d="M175 101C211 101 217 174 244 185M385 101c-36 0-42 73-69 84M175 331c36 0 42-73 69-84m141 84c-36 0-42-73-69-84" />
        <path className="industries-network__connection industries-network__connection--secondary" d="M105 131v158m350-158v158" />
        <circle className="industries-network__junction" cx="105" cy="210" r="4" />
        <circle className="industries-network__junction" cx="455" cy="210" r="4" />

        <g className="industries-network__node" transform="translate(35 70)">
          <rect width="140" height="62" rx="2" />
          <circle cx="17" cy="21" r="3" />
          <text x="29" y="24">{industry.visualNodes[0]}</text>
          <path d="M17 40h106" />
          <path d="M17 48h64" />
        </g>
        <g className="industries-network__node" transform="translate(385 70)">
          <rect width="140" height="62" rx="2" />
          <circle cx="17" cy="21" r="3" />
          <text x="29" y="24">{industry.visualNodes[1]}</text>
          <path d="M17 40h106" />
          <path d="M17 48h64" />
        </g>
        <g className="industries-network__node industries-network__node--lower" transform="translate(35 289)">
          <rect width="140" height="62" rx="2" />
          <circle cx="17" cy="21" r="3" />
          <text x="29" y="24">{industry.visualNodes[2]}</text>
          <path d="M17 40h106" />
          <path d="M17 48h64" />
        </g>
        <g className="industries-network__node industries-network__node--lower" transform="translate(385 289)">
          <rect width="140" height="62" rx="2" />
          <circle cx="17" cy="21" r="3" />
          <text x="29" y="24">{industry.visualNodes[3]}</text>
          <path d="M17 40h106" />
          <path d="M17 48h64" />
        </g>
        <g className="industries-network__core">
          <rect x="202" y="174" width="156" height="76" rx="2" />
          <circle cx="280" cy="195" r="4" />
          <text className="industries-network__core-kicker" x="280" y="219">INDUSTRY</text>
          <text className="industries-network__core-title" x="280" y="236">{industry.visualTitle}</text>
        </g>
        <circle className="industries-network__spark" cx="280" cy="174" r="3" />
      </svg>
      <figcaption className="industries-network__caption">
        <span>CONNECTED PROCESS</span>
        <span aria-hidden="true">AUTOMATEMIND / {industry.number}</span>
      </figcaption>
    </figure>
  )
}

function IndustrySection({ industry }) {
  return (
    <article
      className="industries-entry"
      id={industry.id}
      aria-labelledby={`${industry.id}-title`}
      data-industry-reveal
    >
      <div className="industries-entry__copy">
        <div className="industries-entry__eyebrow">
          <span className="industries-entry__number">{industry.number}</span>
          <span>{industry.name}</span>
        </div>
        <h2 id={`${industry.id}-title`}>{industry.headline}</h2>
        <p className="industries-entry__intro">{industry.introduction}</p>

        <div className="industries-entry__details">
          <div className="industries-entry__list">
            <h3>Everyday challenges</h3>
            <ul>
              {industry.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
            </ul>
          </div>
          <div className="industries-entry__list industries-entry__list--solutions">
            <h3>Where AI can help</h3>
            <ul>
              {industry.solutions.map((solution) => <li key={solution}>{solution}</li>)}
            </ul>
          </div>
        </div>

        <div className="industries-entry__value">
          <span>THE OPPORTUNITY</span>
          <p>{industry.value}</p>
        </div>
        <p className="industries-entry__note">{industry.note}</p>
        <Link className="industries-text-link" to="/contact">
          Discuss This Solution <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <IndustryNetworkGraphic industry={industry} />
    </article>
  )
}

function IndustriesHeroGraphic() {
  return (
    <div className="industries-hero-graphic" aria-hidden="true">
      <svg viewBox="0 0 560 480">
        <circle className="industries-hero-graphic__ring industries-hero-graphic__ring--outer" cx="280" cy="240" r="184" />
        <circle className="industries-hero-graphic__ring industries-hero-graphic__ring--middle" cx="280" cy="240" r="138" />
        <path className="industries-hero-graphic__line" d="M280 58v104m0 156v104M98 240h104m156 0h104M151 111l74 74m110 110 74 74m0-258-74 74m-110 110-74 74" />
        <path className="industries-hero-graphic__line industries-hero-graphic__line--fine" d="M280 77c-91 0-163 72-163 163s72 163 163 163 163-72 163-163S371 77 280 77Z" />
        <circle className="industries-hero-graphic__node" cx="280" cy="58" r="5" />
        <circle className="industries-hero-graphic__node" cx="462" cy="240" r="5" />
        <circle className="industries-hero-graphic__node" cx="280" cy="422" r="5" />
        <circle className="industries-hero-graphic__node" cx="98" cy="240" r="5" />
        <g className="industries-hero-graphic__core">
          <circle cx="280" cy="240" r="79" />
          <circle cx="280" cy="240" r="62" />
          <path d="M253 240h54m-27-27v54" />
          <circle cx="280" cy="240" r="5" />
        </g>
        <g className="industries-hero-graphic__label" transform="translate(212 80)">
          <rect width="136" height="33" rx="1" />
          <text x="68" y="21">PEOPLE</text>
        </g>
        <g className="industries-hero-graphic__label" transform="translate(394 223)">
          <rect width="132" height="33" rx="1" />
          <text x="66" y="21">PROCESS</text>
        </g>
        <g className="industries-hero-graphic__label" transform="translate(212 367)">
          <rect width="136" height="33" rx="1" />
          <text x="68" y="21">SYSTEMS</text>
        </g>
        <g className="industries-hero-graphic__label" transform="translate(34 223)">
          <rect width="132" height="33" rx="1" />
          <text x="66" y="21">INTELLIGENCE</text>
        </g>
        <circle className="industries-hero-graphic__pulse" cx="280" cy="58" r="10" />
        <circle className="industries-hero-graphic__pulse industries-hero-graphic__pulse--delayed" cx="462" cy="240" r="10" />
      </svg>
      <span className="industries-hero-graphic__stamp">A MORE CONNECTED WAY TO WORK</span>
    </div>
  )
}

export function IndustriesHeroSection() {
  return (
    <header className="industries-hero">
      <div className="industries-hero__inner container">
        <div className="industries-hero__copy" data-industry-reveal>
          <span className="industries-kicker">INDUSTRIES</span>
          <h1>Intelligence Built <span>Around Your</span> <em>Industry.</em></h1>
          <p>Every business works differently. We build AI solutions, intelligent workflows, and custom software around the challenges, processes, and opportunities that matter to your industry.</p>
          <div className="industries-hero__actions">
            <Link className="button primary-button" to="/contact">
              Discuss Your Industry <span className="button-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="button secondary-button" to="/services">
              Explore Our Solutions <span className="button-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <IndustriesHeroGraphic />
      </div>
    </header>
  )
}

export function IndustriesExplorerSection() {
  useIndustryPageMotion()

  return (
    <>
      <nav className="industries-index" aria-label="Explore industries">
        <div className="industries-index__inner container">
          <span className="industries-index__label">EXPLORE BY INDUSTRY</span>
          <ol>
            {industryNavigation.map(({ id, number, name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    window.history.pushState(null, '', `#${id}`)
                    const target = document.getElementById(id)
                    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
                  }}
                >
                  <span>{number}</span>{name}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div className="industries-content">
        {industries.map((industry) => <IndustrySection key={industry.id} industry={industry} />)}
      </div>

      <section className="industries-capabilities" aria-labelledby="industries-capabilities-title">
        <div className="industries-capabilities__inner container">
          <div className="industries-capabilities__heading" data-industry-reveal>
            <span className="industries-kicker">BUILT AROUND YOUR WORK</span>
            <h2 id="industries-capabilities-title">Different Industries.<br /><em>One Intelligent Foundation.</em></h2>
            <p>Flexible building blocks, brought together around the way your business works.</p>
          </div>
          <ul className="industries-capabilities__list" data-industry-reveal>
            {capabilities.map((capability, index) => (
              <li key={capability.name}>
                <a href={capability.href}>
                  <span className="industries-capabilities__number">0{index + 1}</span>
                  <span className="industries-capabilities__copy">
                    <strong>{capability.name}</strong>
                    <span>{capability.description}</span>
                  </span>
                  <span className="industries-capabilities__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="industries-final" aria-labelledby="industries-final-title">
        <div className="industries-final__inner container" data-industry-reveal>
          <div>
            <span className="industries-kicker">LET&apos;S TALK ABOUT YOUR BUSINESS</span>
            <h2 id="industries-final-title">Your Industry.<br />Your Challenges.<br /><em>A Smarter Solution.</em></h2>
          </div>
          <div className="industries-final__action">
            <p>Tell us how your business works, where time gets lost, and what you want to improve. We&apos;ll explore a practical solution around your needs.</p>
            <Link className="button primary-button" to="/contact">
              Discuss Your Project <span className="button-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
