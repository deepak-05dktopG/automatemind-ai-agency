import { useEffect, useRef } from 'react'
import { MascotGraphic } from './MascotGraphic'
import './ServiceDetailMotionGraphic.css'

const serviceScenes = {
  agents: {
    label: 'AI AGENTS',
    status: 'READY TO ACT',
    caption: 'Understand. Respond. Follow through.',
    mascot: 'blue',
    mark: '↗',
    accent: '#4bafff',
    bright: '#a5dcff',
    glow: 'rgb(75 175 255 / 23%)',
    Scene: AgentScene,
  },
  agentic: {
    label: 'AGENTIC AI',
    status: 'PLAN IN MOTION',
    caption: 'A goal, carried through every step.',
    mascot: 'green',
    mark: '✦',
    accent: '#b5d94b',
    bright: '#e5f89b',
    glow: 'rgb(181 217 75 / 21%)',
    Scene: AgenticScene,
  },
  assistants: {
    label: 'AI ASSISTANTS',
    status: 'CONTEXT CONNECTED',
    caption: 'Useful answers, grounded in your knowledge.',
    mascot: 'blue',
    mark: '…',
    accent: '#48d5cc',
    bright: '#a0fff0',
    glow: 'rgb(72 213 204 / 20%)',
    Scene: AssistantScene,
  },
  workflows: {
    label: 'SMART WORKFLOWS',
    status: 'SYSTEMS IN SYNC',
    caption: 'The right information, at the right step.',
    mascot: 'green',
    mark: '↔',
    accent: '#a78bfa',
    bright: '#d8caff',
    glow: 'rgb(167 139 250 / 22%)',
    Scene: WorkflowScene,
  },
  automation: {
    label: 'PROCESS AUTOMATION',
    status: 'PROCESS RUNNING',
    caption: 'Reliable steps. Clear human checkpoints.',
    mascot: 'red',
    mark: '✓',
    accent: '#e4a943',
    bright: '#ffdc91',
    glow: 'rgb(228 169 67 / 23%)',
    Scene: ProcessScene,
  },
  'intelligent-tasks': {
    label: 'INTELLIGENT TASKS',
    status: 'TASK COMPLETED',
    caption: 'Routine details handled with care.',
    mascot: 'blue',
    mark: '⌕',
    accent: '#fa806f',
    bright: '#ffc0aa',
    glow: 'rgb(250 128 111 / 22%)',
    Scene: IntelligentTasksScene,
  },
  'business-systems': {
    label: 'BUSINESS SYSTEMS',
    status: 'OPERATIONS IN VIEW',
    caption: 'Your everyday work, connected and visible.',
    mascot: 'green',
    mark: '▦',
    accent: '#70d4a0',
    bright: '#b3f4cc',
    glow: 'rgb(112 212 160 / 22%)',
    Scene: BusinessSystemsScene,
  },
  'custom-platforms': {
    label: 'CUSTOM PLATFORMS',
    status: 'BUILT TO FIT',
    caption: 'A digital experience shaped around your business.',
    mascot: 'red',
    mark: '⌘',
    accent: '#f080b3',
    bright: '#ffc0dc',
    glow: 'rgb(240 128 179 / 22%)',
    Scene: CustomPlatformsScene,
  },
  'ai-apps': {
    label: 'AI-POWERED APPS',
    status: 'IDEA IN USE',
    caption: 'Intelligence made practical for people.',
    mascot: 'blue',
    mark: '✦',
    accent: '#6296ff',
    bright: '#b1caff',
    glow: 'rgb(98 150 255 / 23%)',
    Scene: AiAppsScene,
  },
}

function Signal({ children, className = '' }) {
  return <span className={`service-motion__signal ${className}`.trim()}>{children}</span>
}

function Mascot({ className = '', variant = 'blue', mark }) {
  return (
    <span className={`service-motion__mascot ${className}`.trim()}>
      <MascotGraphic variant={variant} className="service-motion__mascot-art" label="AutomateMind mascot" />
      <span className="service-motion__mascot-mark" aria-hidden="true">{mark}</span>
    </span>
  )
}

function AgentScene() {
  return (
    <div className="service-motion__scene service-motion__scene--agents">
      <div className="service-motion__request service-motion__card">
        <span className="service-motion__mini-label">NEW REQUEST</span>
        <span className="service-motion__request-line" />
        <span className="service-motion__request-line service-motion__request-line--short" />
        <Signal>Customer question</Signal>
      </div>
      <div className="service-motion__agent-orbit"><i /><i /><i /></div>
      <Mascot variant="blue" mark="↗" />
      <div className="service-motion__result service-motion__card">
        <span className="service-motion__mini-label">NEXT ACTION</span>
        <strong>Helpful reply sent</strong>
        <Signal className="service-motion__signal--success">DONE</Signal>
      </div>
      <span className="service-motion__data-dot service-motion__data-dot--agents" />
    </div>
  )
}

function AgenticScene() {
  return (
    <div className="service-motion__scene service-motion__scene--agentic">
      <div className="service-motion__plan">
        <div><i>01</i><span>Understand goal</span><b>✓</b></div>
        <div><i>02</i><span>Choose next step</span><b>✓</b></div>
        <div><i>03</i><span>Check the result</span><b className="service-motion__pending">···</b></div>
      </div>
      <div className="service-motion__agentic-loop"><i /><i /><i /></div>
      <Mascot variant="green" mark="✦" />
      <Signal className="service-motion__agentic-tag">HUMAN APPROVAL WHEN NEEDED</Signal>
    </div>
  )
}

function AssistantScene() {
  return (
    <div className="service-motion__scene service-motion__scene--assistants">
      <div className="service-motion__knowledge service-motion__card">
        <span className="service-motion__mini-label">BUSINESS KNOWLEDGE</span>
        <div><i>DOC</i><span>Team handbook</span></div>
        <div><i>FAQ</i><span>Customer answers</span></div>
      </div>
      <div className="service-motion__chat service-motion__chat--question">
        How do I get started?
      </div>
      <div className="service-motion__chat service-motion__chat--answer">
        Here are the right next steps.
      </div>
      <Mascot className="service-motion__mascot--assistant" variant="blue" mark="…" />
      <span className="service-motion__chat-spark" aria-hidden="true">✦</span>
    </div>
  )
}

function WorkflowScene() {
  return (
    <div className="service-motion__scene service-motion__scene--workflows">
      <div className="service-motion__app-node service-motion__app-node--inbox"><i>IN</i><span>Inbox</span></div>
      <div className="service-motion__app-node service-motion__app-node--crm"><i>CRM</i><span>Client record</span></div>
      <div className="service-motion__app-node service-motion__app-node--team"><i>TEAM</i><span>Team update</span></div>
      <svg className="service-motion__workflow-lines" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M22 18 C39 18 39 36 50 36 S61 54 78 54" />
        <path d="M22 54 C39 54 39 36 50 36 S61 18 78 18" />
        <circle cx="50" cy="36" r="2" />
      </svg>
      <Mascot className="service-motion__mascot--workflow" variant="green" mark="↔" />
      <span className="service-motion__flow-pulse" />
    </div>
  )
}

function ProcessScene() {
  return (
    <div className="service-motion__scene service-motion__scene--process">
      <div className="service-motion__process-line"><i /><i /><i /><i /></div>
      <div className="service-motion__process-steps">
        <div><i>01</i><span>Receive</span></div>
        <div><i>02</i><span>Review</span></div>
        <div className="service-motion__process-human"><i>03</i><span>Approve</span></div>
        <div><i>04</i><span>Complete</span></div>
      </div>
      <Mascot className="service-motion__mascot--process" variant="red" mark="✓" />
      <Signal className="service-motion__process-tag">PERSON IN CONTROL</Signal>
    </div>
  )
}

function IntelligentTasksScene() {
  return (
    <div className="service-motion__scene service-motion__scene--tasks">
      <div className="service-motion__document">
        <div className="service-motion__document-head"><i /><span>INVOICE_024.PDF</span><b>↗</b></div>
        <i className="service-motion__document-line" />
        <i className="service-motion__document-line service-motion__document-line--wide" />
        <i className="service-motion__document-line" />
        <div className="service-motion__scan" />
        <div className="service-motion__document-total"><span>TOTAL</span><b>$1,240.00</b></div>
      </div>
      <Mascot className="service-motion__mascot--tasks" variant="blue" mark="⌕" />
      <div className="service-motion__extracted service-motion__card">
        <span className="service-motion__mini-label">DETAILS FOUND</span>
        <div><i>✓</i><span>Vendor</span></div>
        <div><i>✓</i><span>Due date</span></div>
        <div><i>✓</i><span>Amount</span></div>
      </div>
    </div>
  )
}

function BusinessSystemsScene() {
  return (
    <div className="service-motion__scene service-motion__scene--systems">
      <div className="service-motion__dashboard service-motion__card">
        <div className="service-motion__dashboard-head"><span>BUSINESS OVERVIEW</span><i>•••</i></div>
        <div className="service-motion__metrics">
          <div><span>ACTIVE WORK</span><b>24</b></div>
          <div><span>ON TRACK</span><b>92%</b></div>
        </div>
        <div className="service-motion__chart"><i /><i /><i /><i /><i /><b /></div>
        <div className="service-motion__dashboard-foot"><i /> Live team activity</div>
      </div>
      <Mascot className="service-motion__mascot--systems" variant="green" mark="▦" />
      <div className="service-motion__system-tag">ONE CLEAR VIEW</div>
    </div>
  )
}

function CustomPlatformsScene() {
  return (
    <div className="service-motion__scene service-motion__scene--platforms">
      <div className="service-motion__portal">
        <div className="service-motion__portal-head"><i /><i /><i /><span>YOUR BUSINESS PORTAL</span></div>
        <div className="service-motion__portal-side"><i /><i /><i /><i /></div>
        <div className="service-motion__portal-content">
          <span>WELCOME BACK</span>
          <b>Your work, in one place.</b>
          <div><i /><i /><i /></div>
          <Signal>PERSONALIZED DASHBOARD</Signal>
        </div>
      </div>
      <Mascot className="service-motion__mascot--platforms" variant="red" mark="⌘" />
      <span className="service-motion__platform-glow" />
    </div>
  )
}

function AiAppsScene() {
  return (
    <div className="service-motion__scene service-motion__scene--apps">
      <div className="service-motion__app-prompt">
        <span className="service-motion__mini-label">ASK YOUR BUSINESS DATA</span>
        <span>Which projects need attention?</span>
        <i>↗</i>
      </div>
      <div className="service-motion__app-phone">
        <div className="service-motion__phone-speaker" />
        <span>WORKSPACE</span>
        <b>Good morning.</b>
        <i /><i /><i />
        <div><strong>3</strong><small>items to review</small></div>
      </div>
      <Mascot className="service-motion__mascot--apps" variant="blue" mark="✦" />
      <div className="service-motion__app-answer"><i>✦</i><span>3 projects need a follow-up today</span></div>
    </div>
  )
}

export function ServiceDetailMotionGraphic({ service, serviceName }) {
  const graphicRef = useRef(null)
  const graphic = serviceScenes[service]

  if (!graphic) {
    throw new Error(`Unknown service motion graphic: ${service}`)
  }

  useEffect(() => {
    const element = graphicRef.current
    if (!element) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('is-visible', entry.isIntersecting)
    }, { rootMargin: '100px 0px', threshold: 0.05 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const { Scene } = graphic

  return (
    <div
      className={`service-motion service-motion--${service}`}
      ref={graphicRef}
      role="img"
      aria-label={`${serviceName || graphic.label}: ${graphic.caption}`}
      style={{
        '--motion-accent': graphic.accent,
        '--motion-bright': graphic.bright,
        '--motion-glow': graphic.glow,
      }}
    >
      <div className="service-motion__topbar">
        <span className="service-motion__brand"><i /> AUTOMATEMIND</span>
        <span className="service-motion__topbar-label">{graphic.label}</span>
        <span className="service-motion__status"><i /> {graphic.status}</span>
      </div>
      <div className="service-motion__canvas">
        <div className="service-motion__grid" aria-hidden="true" />
        <Scene />
      </div>
      <div className="service-motion__footer">
        <span>{graphic.caption}</span>
        <span className="service-motion__footer-signal"><i /> LIVE SYSTEM</span>
      </div>
    </div>
  )
}

