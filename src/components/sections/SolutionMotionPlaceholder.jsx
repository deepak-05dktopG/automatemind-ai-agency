import { useEffect, useRef } from 'react'
import { MascotGraphic } from '../motion-graphics/MascotGraphic'
import './SolutionMotionGraphic.css'

const sectionThemes = [
  { accent: '#4bafff', bright: '#b3e2ff', glow: 'rgb(75 175 255 / 26%)', mark: '↗' },
  { accent: '#b5d94b', bright: '#e8fa9e', glow: 'rgb(181 217 75 / 24%)', mark: '✦' },
  { accent: '#48d5cc', bright: '#a7fff2', glow: 'rgb(72 213 204 / 24%)', mark: '…' },
  { accent: '#a78bfa', bright: '#dfd4ff', glow: 'rgb(167 139 250 / 26%)', mark: '↔' },
  { accent: '#e4a943', bright: '#ffe19e', glow: 'rgb(228 169 67 / 26%)', mark: '✓' },
  { accent: '#fa806f', bright: '#ffc6b3', glow: 'rgb(250 128 111 / 25%)', mark: '⌕' },
  { accent: '#70d4a0', bright: '#b8f7d3', glow: 'rgb(112 212 160 / 24%)', mark: '▦' },
  { accent: '#f080b3', bright: '#ffc7e2', glow: 'rgb(240 128 179 / 25%)', mark: '⌘' },
  { accent: '#6296ff', bright: '#b8d0ff', glow: 'rgb(98 150 255 / 26%)', mark: '✦' },
]

const mascotCycle = ['blue', 'green', 'red']

// Distinct 6-scene rotation per section so no two cards in the same section share a visual
const sectionSceneMaps = [
  ['conversation', 'knowledge', 'schedule', 'routing', 'notify', 'blueprint'],
  ['agentic', 'pipeline', 'sync', 'notify', 'routing', 'blueprint'],
  ['conversation', 'knowledge', 'summarize', 'schedule', 'platform', 'blueprint'],
  ['routing', 'sync', 'agentic', 'notify', 'pipeline', 'blueprint'],
  ['pipeline', 'sync', 'agentic', 'notify', 'metrics', 'blueprint'],
  ['knowledge', 'routing', 'summarize', 'platform', 'pipeline', 'blueprint'],
  ['metrics', 'platform', 'knowledge', 'notify', 'summarize', 'blueprint'],
  ['platform', 'routing', 'metrics', 'schedule', 'sync', 'blueprint'],
  ['platform', 'metrics', 'summarize', 'knowledge', 'notify', 'blueprint'],
]

export function SolutionMotionPlaceholder({
  className = '',
  aspectRatio = '16 / 9',
  title = '',
  marker = 'BLUEPRINT',
  sectionIndex = 0,
  cardIndex = 0,
}) {
  const ref = useRef(null)
  const scenesForSection = sectionSceneMaps[sectionIndex % sectionSceneMaps.length]
  const scene = scenesForSection[cardIndex % scenesForSection.length]
  const theme = sectionThemes[sectionIndex % sectionThemes.length]
  const mascotVariant = mascotCycle[(sectionIndex + cardIndex) % mascotCycle.length]

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete el.dataset.solOff
      else el.dataset.solOff = ''
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`sol-motion ${className}`.trim()}
      style={{
        '--solution-motion-aspect-ratio': aspectRatio,
        '--sol-accent': theme.accent,
        '--sol-bright': theme.bright,
        '--sol-glow': theme.glow,
      }}
      aria-hidden="true"
    >
      <div className="sol-motion__head">
        <span>{marker}</span>
        <span className="sol-motion__live"><i />ACTIVE</span>
      </div>

      <div className="sol-motion__stage">
        {scene !== 'sync' && scene !== 'blueprint' && (
          <span className="sol-motion__mascot-wrap">
            <MascotGraphic variant={mascotVariant} className="sol-motion__mascot-svg" label="" />
            <span className="sol-motion__mascot-badge">{theme.mark}</span>
          </span>
        )}

        {scene === 'conversation' && (
          <div className="sol-scene--conversation">
            <div className="sol-bubble sol-bubble--in">{title || 'New inquiry'}</div>
            <div className="sol-bubble sol-bubble--out">✓ Grounded reply sent</div>
          </div>
        )}

        {scene === 'knowledge' && (
          <div className="sol-scene--knowledge">
            <div className="sol-doc">
              <span />
              <span />
              <span />
              <i className="sol-doc__beam" />
            </div>
            <span className="sol-arrow-pulse">→</span>
            <div className="sol-extract">
              <b>CONTEXT</b>
              <span />
            </div>
          </div>
        )}

        {scene === 'schedule' && (
          <div className="sol-scene--schedule">
            <div className="sol-slot"><span>10:00</span><small>OPEN</small></div>
            <div className="sol-slot sol-slot--active"><span>11:30</span><small>BOOKED</small></div>
            <div className="sol-slot"><span>14:00</span><small>OPEN</small></div>
          </div>
        )}

        {scene === 'agentic' && (
          <div className="sol-scene--agentic">
            <div className="sol-step-row"><i>01</i><span>Goal mapped</span><b>✓</b></div>
            <div className="sol-step-row sol-step-row--active"><i>02</i><span>Tools &amp; checks</span><b>···</b></div>
            <div className="sol-step-row"><i>03</i><span>Human approval</span><b>OK</b></div>
          </div>
        )}

        {scene === 'sync' && (
          <div className="sol-scene--sync">
            <span className="sol-motion__mascot-wrap">
              <MascotGraphic variant={mascotVariant} className="sol-motion__mascot-svg" label="" />
            </span>
            <div className="sol-wire"><i /></div>
            <span className="sol-motion__mascot-wrap">
              <MascotGraphic variant={mascotCycle[(sectionIndex + cardIndex + 1) % mascotCycle.length]} className="sol-motion__mascot-svg" label="" />
              <span className="sol-motion__mascot-badge">✓</span>
            </span>
          </div>
        )}

        {scene === 'pipeline' && (
          <div className="sol-scene--pipeline">
            <div className="sol-pipe-track"><i /></div>
            <div className="sol-pipe-tags">
              <span>INTAKE</span>
              <span>RULES</span>
              <span>DONE</span>
            </div>
          </div>
        )}

        {scene === 'metrics' && (
          <div className="sol-scene--metrics">
            <div className="sol-bars"><i /><i /><i /><i /></div>
            <div className="sol-stat-box">
              <b>LIVE</b>
              <span>● IN VIEW</span>
            </div>
          </div>
        )}

        {scene === 'platform' && (
          <div className="sol-scene--platform">
            <div className="sol-search-bar">
              <span>{title || 'Workspace'}</span>
              <i>READY</i>
            </div>
            <div className="sol-cards-mini"><span /><span /><span /></div>
          </div>
        )}

        {scene === 'routing' && (
          <div className="sol-scene--routing">
            <div className="sol-route-row"><span>Priority</span><i>TEAM A</i></div>
            <div className="sol-route-row"><span>Standard</span><i>AUTO</i></div>
            <div className="sol-route-row"><span>Review</span><i>APPROVE</i></div>
          </div>
        )}

        {scene === 'notify' && (
          <div className="sol-scene--notify">
            <div className="sol-toast"><i /><span>Update triggered</span></div>
            <div className="sol-toast"><i /><span>Next step ready</span></div>
          </div>
        )}

        {scene === 'summarize' && (
          <div className="sol-scene--summarize">
            <div className="sol-raw-lines"><span /><span /><span /><span /></div>
            <span className="sol-arrow-pulse">→</span>
            <div className="sol-sum-pills">
              <b>✓ Key Point 1</b>
              <b>✓ Action Ready</b>
            </div>
          </div>
        )}

        {scene === 'blueprint' && (
          <div className="sol-scene--blueprint">
            <div className="sol-bp-ring" />
            <span className="sol-motion__mascot-wrap">
              <MascotGraphic variant={mascotVariant} className="sol-motion__mascot-svg" label="" />
              <span className="sol-motion__mascot-badge">✦</span>
            </span>
            <div className="sol-bp-core">CUSTOM SYSTEM</div>
          </div>
        )}
      </div>
    </div>
  )
}

export function SolutionsHeroMotion() {
  return (
    <div className="sol-hero-motion" aria-hidden="true">
      <div className="sol-hero-motion__top">
        <span>AUTOMATEMIND / LIVE BLUEPRINTS</span>
        <span className="sol-motion__live"><i />SYSTEMS IN MOTION</span>
      </div>

      <div className="sol-hero-stage-anim">
        <div className="sol-hero-orbit sol-hero-orbit--outer" />
        <div className="sol-hero-orbit sol-hero-orbit--inner" />

        <div className="sol-hero-hub">
          <span className="sol-hero-hub__mascot">
            <MascotGraphic variant="blue" className="sol-motion__mascot-svg" label="" />
          </span>
          <strong>AutomateMind</strong>
          <small>9 Solution Areas</small>
        </div>

        <div className="sol-hero-sat sol-hero-sat--1">
          <span className="sol-hero-sat__bot"><MascotGraphic variant="green" className="sol-motion__mascot-svg" label="" /></span>
          <div><b>AI Agents</b><small>Respond &amp; route</small></div>
        </div>

        <div className="sol-hero-sat sol-hero-sat--2">
          <span className="sol-hero-sat__bot"><MascotGraphic variant="red" className="sol-motion__mascot-svg" label="" /></span>
          <div><b>Workflows</b><small>Sync every step</small></div>
        </div>

        <div className="sol-hero-sat sol-hero-sat--3">
          <div><b>Agentic AI</b><small>Plan &amp; verify</small></div>
        </div>

        <div className="sol-hero-sat sol-hero-sat--4">
          <div><b>Platforms</b><small>Built to fit</small></div>
        </div>

        <span className="sol-hero-pulse sol-hero-pulse--a" />
        <span className="sol-hero-pulse sol-hero-pulse--b" />
      </div>

      <div className="sol-hero-motion__foot">
        <span>54 PRACTICAL BLUEPRINTS</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </div>
  )
}
