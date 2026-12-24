import { useRef, useState } from 'react'
import './ContactSections.css'

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

const initialValues = {
  name: '',
  email: '',
  company: '',
  website: '',
  service: '',
  budget: '',
  details: '',
  fax: '',
}

const serviceOptions = [
  'AI Voice Agents',
  'AI Chatbots',
  'Workflow Automation',
  'Intelligent Task Automation',
  'Business Systems',
  'Custom Platforms',
  'AI-Powered Apps',
  'Website & Software Development',
  'AI Consulting',
  'Not Sure Yet',
]

const budgetOptions = [
  'Under $2,500',
  '$2,500 – $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000+',
  'Prefer to discuss',
]

function validateValues(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.email.trim()) errors.email = 'Please enter your work email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, such as name@company.com.'
  }
  if (values.website.trim()) {
    try {
      const website = new URL(values.website.trim())
      if (website.protocol !== 'http:' && website.protocol !== 'https:') {
        errors.website = 'Enter a website address starting with https://.'
      }
    } catch {
      errors.website = 'Enter a valid website address, including https://.'
    }
  }
  if (!values.service) errors.service = 'Choose a service or select “Not Sure Yet.”'
  if (!values.details.trim()) errors.details = 'Tell us a little about your project.'

  return errors
}

function ContactNetworkGraphic() {
  return (
    <figure className="contact-network" aria-hidden="true">
      <svg viewBox="0 0 540 440">
        <circle className="contact-network__orbit contact-network__orbit--outer" cx="270" cy="220" r="176" />
        <circle className="contact-network__orbit contact-network__orbit--inner" cx="270" cy="220" r="132" />
        <path className="contact-network__path" d="M270 44v111m0 130v111M94 220h111m130 0h111M145 95l79 79m92 92 79 79m0-250-79 79m-92 92-79 79" />
        <path className="contact-network__path contact-network__path--dashed" d="M270 75c-80 0-145 65-145 145s65 145 145 145 145-65 145-145S350 75 270 75Z" />
        <g className="contact-network__node" transform="translate(231 20)">
          <rect width="78" height="43" />
          <path d="M17 15h44M17 25h28" />
          <circle cx="63" cy="33" r="2.5" />
        </g>
        <g className="contact-network__node" transform="translate(431 197)">
          <rect width="78" height="43" />
          <path d="M17 15h44M17 25h28" />
          <circle cx="63" cy="33" r="2.5" />
        </g>
        <g className="contact-network__node" transform="translate(231 377)">
          <rect width="78" height="43" />
          <path d="M17 15h44M17 25h28" />
          <circle cx="63" cy="33" r="2.5" />
        </g>
        <g className="contact-network__node" transform="translate(31 197)">
          <rect width="78" height="43" />
          <path d="M17 15h44M17 25h28" />
          <circle cx="63" cy="33" r="2.5" />
        </g>
        <g className="contact-network__core">
          <circle cx="270" cy="220" r="62" />
          <circle cx="270" cy="220" r="44" />
          <path d="M248 220h44m-22-22v44" />
          <circle cx="270" cy="220" r="5" />
        </g>
        <circle className="contact-network__spark" cx="270" cy="44" r="4" />
        <circle className="contact-network__spark" cx="446" cy="220" r="4" />
        <circle className="contact-network__spark" cx="270" cy="396" r="4" />
        <circle className="contact-network__spark" cx="94" cy="220" r="4" />
      </svg>
      <figcaption>GOOD WORK STARTS WITH A CONVERSATION</figcaption>
    </figure>
  )
}

function FieldError({ id, children }) {
  return children ? <span className="contact-field__error" id={id}>{children}</span> : null
}

export function ContactHeroSection() {
  const scrollToForm = (event) => {
    event.preventDefault()
    window.history.pushState(null, '', '#project-enquiry')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('project-enquiry')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <header className="contact-hero">
      <div className="container contact-hero__inner">
        <div className="contact-hero__copy" data-contact-reveal>
          <span className="contact-kicker">LET&apos;S TALK</span>
          <h1>Let&apos;s Build Something <em>That Moves You Forward.</em></h1>
          <p>Every great solution starts with understanding the problem. Tell us what you&apos;re working on, what you&apos;d like to improve, or where your business needs a smarter approach.</p>
          <a className="button primary-button" href="#project-enquiry" onClick={scrollToForm}>
            Tell Us About Your Project <span className="button-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
        <ContactNetworkGraphic />
      </div>
    </header>
  )
}

export function ContactFormSection() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef(null)

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    setStatus('idle')
    setFormMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = validateValues(values)
    setErrors(nextErrors)
    setFormMessage('')

    if (Object.keys(nextErrors).length) {
      setStatus('invalid')
      setFormMessage('Please review the highlighted fields and try again.')
      formRef.current?.elements.namedItem(Object.keys(nextErrors)[0])?.focus()
      return
    }

    if (!contactEndpoint) {
      setStatus('error')
      setFormMessage('The project enquiry form is not connected yet. Please email hello@automatemind.com to get in touch.')
      return
    }

    setIsSubmitting(true)
    setStatus('submitting')

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          website: values.website.trim(),
          service: values.service,
          budget: values.budget,
          details: values.details.trim(),
          fax: values.fax,
        }),
        signal: controller.signal,
      })

      let result
      try {
        result = await response.json()
      } catch {
        result = null
      }

      if (response.status === 422 && result?.errors && typeof result.errors === 'object') {
        const fieldNames = ['name', 'email', 'company', 'website', 'service', 'budget', 'details']
        const serverErrors = Object.fromEntries(
          Object.entries(result.errors).filter(([field, message]) => fieldNames.includes(field) && typeof message === 'string'),
        )
        setErrors((current) => ({ ...current, ...serverErrors }))
        setStatus('invalid')
        setFormMessage('Please review the highlighted fields and try again.')
        if (Object.keys(serverErrors).length) {
          formRef.current?.elements.namedItem(Object.keys(serverErrors)[0])?.focus()
        }
        return
      }

      if (!response.ok || result?.success !== true) {
        throw new Error('The enquiry could not be confirmed.')
      }

      setValues(initialValues)
      setErrors({})
      setStatus('success')
      setFormMessage('Thank you. Your enquiry has been received, and our team will be in touch.')
    } catch (error) {
      setStatus('error')
      setFormMessage(error.name === 'AbortError'
        ? 'The request took too long to complete. Your details are still here—please try again.'
        : 'We couldn’t send your enquiry just now. Your details are still here—please try again or email hello@automatemind.com.')
    } finally {
      window.clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  const errorFor = (field) => errors[field]

  return (
    <section className="contact-form-section" id="project-enquiry" aria-labelledby="contact-form-title">
      <div className="container contact-form-section__inner">
        <div className="contact-form-section__intro" data-contact-reveal>
          <span className="contact-kicker">YOUR PROJECT, YOUR PRIORITIES</span>
          <h2 id="contact-form-title">Tell Us What You <em>Have in Mind.</em></h2>
          <p>Share a few details so we can better understand your goals.</p>
        </div>

        <div className="contact-form-panel" data-contact-reveal>
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__fields">
              <div className="contact-field">
                <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span></label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={updateValue}
                  required
                  aria-invalid={Boolean(errorFor('name'))}
                  aria-describedby={errorFor('name') ? 'contact-name-error' : undefined}
                />
                <FieldError id="contact-name-error">{errorFor('name')}</FieldError>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Work email <span aria-hidden="true">*</span></label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={updateValue}
                  required
                  aria-invalid={Boolean(errorFor('email'))}
                  aria-describedby={errorFor('email') ? 'contact-email-error' : undefined}
                />
                <FieldError id="contact-email-error">{errorFor('email')}</FieldError>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-company">Company or business name</label>
                <input
                  autoComplete="organization"
                  id="contact-company"
                  name="company"
                  type="text"
                  value={values.company}
                  onChange={updateValue}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-website">Website URL</label>
                <input
                  autoComplete="url"
                  id="contact-website"
                  name="website"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  value={values.website}
                  onChange={updateValue}
                  aria-invalid={Boolean(errorFor('website'))}
                  aria-describedby={errorFor('website') ? 'contact-website-error' : undefined}
                />
                <FieldError id="contact-website-error">{errorFor('website')}</FieldError>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">Service of interest <span aria-hidden="true">*</span></label>
                <select
                  id="contact-service"
                  name="service"
                  value={values.service}
                  onChange={updateValue}
                  required
                  aria-invalid={Boolean(errorFor('service'))}
                  aria-describedby={errorFor('service') ? 'contact-service-error' : undefined}
                >
                  <option value="">Choose a service</option>
                  {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
                </select>
                <FieldError id="contact-service-error">{errorFor('service')}</FieldError>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-budget">Estimated budget (USD) <span className="contact-field__optional">Optional</span></label>
                <select id="contact-budget" name="budget" value={values.budget} onChange={updateValue}>
                  <option value="">Select a range</option>
                  {budgetOptions.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                </select>
              </div>

              <div className="contact-field contact-field--wide">
                <label htmlFor="contact-details">Project details <span aria-hidden="true">*</span></label>
                <textarea
                  id="contact-details"
                  name="details"
                  rows="6"
                  value={values.details}
                  onChange={updateValue}
                  placeholder="What challenge are you trying to solve? What would a better outcome look like, and how does your current process work?"
                  required
                  aria-invalid={Boolean(errorFor('details'))}
                  aria-describedby={errorFor('details') ? 'contact-details-error' : 'contact-details-hint'}
                />
                <span className="contact-field__hint" id="contact-details-hint">A few sentences is plenty to get the conversation started.</span>
                <FieldError id="contact-details-error">{errorFor('details')}</FieldError>
              </div>
            </div>

            <div className="contact-form__trap" aria-hidden="true">
              <label htmlFor="contact-fax">Leave this field empty</label>
              <input
                autoComplete="off"
                id="contact-fax"
                name="fax"
                tabIndex="-1"
                type="text"
                value={values.fax}
                onChange={updateValue}
              />
            </div>

            <div className="contact-form__footer">
              <p className="contact-form__privacy">Your information will only be used to respond to your enquiry.</p>
              <button className="button primary-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send Project Enquiry'}
                <span className="button-arrow" aria-hidden="true">{isSubmitting ? '…' : '→'}</span>
              </button>
            </div>

            <div
              className={`contact-form__message contact-form__message--${status}`}
              role={status === 'error' || status === 'invalid' ? 'alert' : 'status'}
              aria-live={status === 'error' || status === 'invalid' ? 'assertive' : 'polite'}
            >
              {formMessage && (
                <p>
                  {status === 'error' && !contactEndpoint && !isSubmitting ? (
                    <>The project enquiry form is not connected yet. Please email <a href="mailto:hello@automatemind.com">hello@automatemind.com</a> to get in touch.</>
                  ) : formMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

const nextSteps = [
  {
    number: '01',
    title: 'Share Your Challenge',
    description: 'Tell us what takes too much time, what is difficult to manage, or what you want to build.',
  },
  {
    number: '02',
    title: 'Explore the Possibilities',
    description: 'We review your requirements and identify suitable AI, automation, or software approaches.',
  },
  {
    number: '03',
    title: 'Define the Next Step',
    description: 'Discuss the scope, potential implementation, timeline, and pricing based on your requirements.',
  },
]

export function ContactNextStepsSection() {
  return (
    <section className="contact-next-steps" aria-labelledby="contact-next-steps-title">
      <div className="container">
        <header className="contact-next-steps__heading" data-contact-reveal>
          <span className="contact-kicker">A CLEAR PLACE TO START</span>
          <h2 id="contact-next-steps-title">From First Conversation <em>to Practical Solution.</em></h2>
        </header>
        <ol className="contact-steps">
          {nextSteps.map((step) => (
            <li className="contact-step" key={step.number} data-contact-reveal>
              <span className="contact-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function ContactMethodsSection() {
  return (
    <section className="contact-methods" aria-labelledby="contact-methods-title">
      <div className="container contact-methods__inner" data-contact-reveal>
        <div className="contact-methods__intro">
          <span className="contact-kicker">A DIRECT LINE</span>
          <h2 id="contact-methods-title">Prefer a Different <em>Way to Connect?</em></h2>
        </div>
        <div className="contact-methods__email">
          <span>Email</span>
          <a href="mailto:hello@automatemind.com">hello@automatemind.com <b aria-hidden="true">↗</b></a>
          <p>For project enquiries and general questions, send us a note.</p>
        </div>
        <p className="contact-methods__availability">Email is our currently configured direct contact channel.</p>
      </div>
    </section>
  )
}

export function ContactFinalSection() {
  const scrollToForm = (event) => {
    event.preventDefault()
    window.history.pushState(null, '', '#project-enquiry')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('project-enquiry')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="contact-final" aria-labelledby="contact-final-title">
      <div className="container contact-final__inner" data-contact-reveal>
        <div>
          <span className="contact-kicker">START WHERE YOU ARE</span>
          <h2 id="contact-final-title">You Don&apos;t Need Every Answer <em>Before You Start.</em></h2>
        </div>
        <div className="contact-final__action">
          <p>You just need a problem worth solving. Let&apos;s explore what the right combination of AI, automation, and software could make possible for your business.</p>
          <a className="button primary-button" href="#project-enquiry" onClick={scrollToForm}>
            Start Your Enquiry <span className="button-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
