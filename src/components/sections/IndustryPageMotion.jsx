import { useEffect, useRef } from 'react'
import './IndustryPageMotion.css'

const sectorMeta = {
  'healthcare-clinics': { color: '#0e7490', tint: 'rgb(14 116 144 / 11%)', tag: 'CARE & TRIAGE' },
  'ecommerce-retail': { color: '#2563eb', tint: 'rgb(37 99 235 / 10%)', tag: 'STORE & ORDERS' },
  'real-estate': { color: '#b8863b', tint: 'rgb(184 134 59 / 13%)', tag: 'PROPERTY & LEADS' },
  'education-elearning': { color: '#7c3aed', tint: 'rgb(124 58 237 / 10%)', tag: 'COURSES & ADMISSIONS' },
  'professional-services': { color: '#047857', tint: 'rgb(4 120 87 / 10%)', tag: 'CLIENT & DOCS' },
  'manufacturing-logistics': { color: '#c2410c', tint: 'rgb(194 65 12 / 10%)', tag: 'PLANT & TRANSIT' },
  'hospitality-travel': { color: '#be185d', tint: 'rgb(190 24 93 / 10%)', tag: 'GUEST & BOOKINGS' },
  'startups-small-businesses': { color: '#4d7c0f', tint: 'rgb(77 124 15 / 11%)', tag: 'SCALE & SPEED' },
}

export function IndustryCardMotion({ industry }) {
  const ref = useRef(null)
  const meta = sectorMeta[industry.id] || sectorMeta['healthcare-clinics']

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete el.dataset.indOff
      else el.dataset.indOff = ''
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="ind-stage"
      style={{ '--ind-color': meta.color, '--ind-tint': meta.tint }}
      aria-hidden="true"
    >
      <div className="ind-stage__top">
        <span className="ind-stage__sector"><i />{meta.tag}</span>
        <span>SECTOR {industry.number}</span>
      </div>

      <div className="ind-stage__canvas">
        {/* 01 Healthcare: ECG Heartbeat Wave + Medical Cross + Appointment Card */}
        {industry.id === 'healthcare-clinics' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <rect x="20" y="20" width="300" height="120" rx="12" fill="#fff" stroke="rgba(16,42,58,0.12)" />
            <g className="ind-cross-pulse" transform="translate(68 80)">
              <circle r="24" fill="rgba(14,116,144,0.12)" />
              <path d="M-10 -3 H-3 V-10 H3 V-3 H10 V3 H3 V10 H-3 V3 H-10 Z" fill="#0e7490" />
            </g>
            <path
              className="ind-ecg-line"
              d="M108 82 H138 L148 54 L160 108 L172 42 L184 96 L194 82 H295"
            />
            <rect x="215" y="34" width="88" height="24" rx="12" fill="#0e7490" />
            <text x="259" y="49" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">10:30 BOOKED ✓</text>
          </svg>
        )}

        {/* 02 E-commerce: Conveyor Belt Package + Barcode Scanner */}
        {industry.id === 'ecommerce-retail' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <line x1="30" y1="118" x2="310" y2="118" stroke="#102a3a" strokeWidth="3" strokeDasharray="8 6" />
            <rect x="140" y="26" width="60" height="12" rx="6" fill="#102a3a" />
            <polygon className="ind-scan-laser" points="146,38 194,38 206,82 134,82" fill="rgba(37,99,235,0.16)" />
            <g className="ind-pkg-move">
              <rect x="145" y="68" width="50" height="44" rx="6" fill="#fff" stroke="#2563eb" strokeWidth="2" />
              <path d="M145 82 H195 M170 68 V82" stroke="#2563eb" strokeWidth="1.8" />
              <circle cx="184" cy="98" r="7" fill="#2563eb" />
              <path d="M180 98 L183 101 L188 95" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <text x="170" y="142" textAnchor="middle" fill="#2563eb" fontSize="9" fontWeight="800">ORDER TRACKED &amp; DISPATCHED</text>
          </svg>
        )}

        {/* 03 Real Estate: Architectural House Wireframe + Location Pin */}
        {industry.id === 'real-estate' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <path
              className="ind-house-draw"
              d="M70 84 L150 28 L230 84 V134 H70 Z M130 134 V96 H170 V134 M95 92 H115 V112 H95 Z M185 92 H205 V112 H185 Z"
            />
            <g className="ind-pin-bounce" transform="translate(262 66)">
              <path d="M0 -24 C-12 -24 -20 -14 -20 -3 C-20 12 0 28 0 28 C0 28 20 12 20 -3 C20 -14 12 -24 0 -24 Z" fill="#b8863b" />
              <circle cx="0" cy="-4" r="7" fill="#fff" />
            </g>
            <rect x="218" y="110" width="90" height="24" rx="12" fill="#102a3a" />
            <text x="263" y="125" textAnchor="middle" fill="#f7e3b5" fontSize="8.5" fontWeight="800">VIEWING SET ✓</text>
          </svg>
        )}

        {/* 04 Education: Graduation Cap + Learning Path Arc */}
        {industry.id === 'education-elearning' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <path d="M60 118 Q170 42 280 118" fill="none" stroke="rgba(16,42,58,0.14)" strokeWidth="2.5" />
            <path className="ind-progress-arc" d="M60 118 Q170 42 280 118" />
            <circle cx="60" cy="118" r="7" fill="#7c3aed" />
            <circle cx="170" cy="80" r="7" fill="#7c3aed" />
            <circle cx="280" cy="118" r="7" fill="#102a3a" />
            <g className="ind-cap-float" transform="translate(170 44)">
              <polygon points="0,-16 32,-2 0,12 -32,-2" fill="#102a3a" stroke="#7c3aed" strokeWidth="1.5" />
              <path d="M-16 5 V16 Q0 23 16 16 V5" fill="#7c3aed" />
            </g>
            <text x="60" y="138" textAnchor="middle" fill="#556168" fontSize="8.5" fontWeight="700">INQUIRY</text>
            <text x="170" y="104" textAnchor="middle" fill="#7c3aed" fontSize="8.5" fontWeight="800">COURSE MATCH</text>
            <text x="280" y="138" textAnchor="middle" fill="#102a3a" fontSize="8.5" fontWeight="800">ENROLLED</text>
          </svg>
        )}

        {/* 05 Professional Services: Document, Signature Stroke & Rotating Seal */}
        {industry.id === 'professional-services' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <rect x="64" y="18" width="150" height="124" rx="10" fill="#fff" stroke="rgba(16,42,58,0.16)" />
            <line x1="84" y1="42" x2="194" y2="42" stroke="#102a3a" strokeWidth="3" strokeLinecap="round" />
            <line x1="84" y1="58" x2="176" y2="58" stroke="rgba(16,42,58,0.28)" strokeWidth="3" strokeLinecap="round" />
            <line x1="84" y1="74" x2="160" y2="74" stroke="rgba(16,42,58,0.28)" strokeWidth="3" strokeLinecap="round" />
            <path className="ind-sign-stroke" d="M86 116 Q104 96 118 114 T152 108 T188 114" />
            <g className="ind-seal-spin" transform="translate(256 80)">
              <circle r="30" fill="rgba(4,120,87,0.1)" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
              <circle r="20" fill="#047857" />
              <path d="M-7 0 L-2 5 L8 -6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        )}

        {/* 06 Manufacturing & Logistics: Interlocking Gears + Moving Delivery Truck */}
        {industry.id === 'manufacturing-logistics' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <g className="ind-gear-cw" transform="translate(95 56)">
              <circle r="22" fill="none" stroke="#c2410c" strokeWidth="6" strokeDasharray="8 6" />
              <circle r="10" fill="#102a3a" />
            </g>
            <g className="ind-gear-ccw" transform="translate(138 72)">
              <circle r="16" fill="none" stroke="#102a3a" strokeWidth="5" strokeDasharray="6 5" />
              <circle r="7" fill="#c2410c" />
            </g>
            <line x1="30" y1="126" x2="310" y2="126" stroke="rgba(16,42,58,0.2)" strokeWidth="2" />
            <g className="ind-truck-drive" transform="translate(170 90)">
              <rect x="0" y="0" width="44" height="26" rx="4" fill="#c2410c" />
              <path d="M44 8 H60 L66 16 V26 H44 Z" fill="#102a3a" />
              <circle cx="14" cy="28" r="6" fill="#102a3a" stroke="#fff" strokeWidth="2" />
              <circle cx="52" cy="28" r="6" fill="#102a3a" stroke="#fff" strokeWidth="2" />
            </g>
            <rect x="200" y="34" width="102" height="24" rx="12" fill="rgba(194,65,12,0.12)" stroke="#c2410c" />
            <text x="251" y="49" textAnchor="middle" fill="#c2410c" fontSize="8.5" fontWeight="800">OPS SYNCED ●</text>
          </svg>
        )}

        {/* 07 Hospitality & Travel: Flight Arc + Star Rating */}
        {industry.id === 'hospitality-travel' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <circle cx="50" cy="130" r="6" fill="#102a3a" />
            <circle cx="290" cy="120" r="6" fill="#be185d" />
            <path className="ind-plane-arc" d="M 50 130 Q 170 25 290 120" />
            <g className="ind-plane-fly">
              <polygon points="-10,-6 12,0 -10,6 -5,0" fill="#be185d" />
            </g>
            <g className="ind-star-twinkle" transform="translate(170 112)">
              <rect x="-54" y="-15" width="108" height="30" rx="15" fill="#fff" stroke="rgba(190,24,93,0.35)" />
              <text x="0" y="4" textAnchor="middle" fill="#be185d" fontSize="10" fontWeight="800">★ GUEST READY</text>
            </g>
          </svg>
        )}

        {/* 08 Startups & Small Businesses: Growth Curve + Rocket */}
        {industry.id === 'startups-small-businesses' && (
          <svg className="ind-svg" viewBox="0 0 340 160">
            <line x1="40" y1="130" x2="300" y2="130" stroke="rgba(16,42,58,0.18)" strokeWidth="2" />
            <line x1="40" y1="25" x2="40" y2="130" stroke="rgba(16,42,58,0.18)" strokeWidth="2" />
            <path className="ind-growth-line" d="M46 122 Q120 116 175 84 T280 34" />
            <g className="ind-rocket-rise" transform="translate(268 38) rotate(35)">
              <path d="M0 -18 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -18 Z" fill="#4d7c0f" />
              <circle cx="0" cy="-3" r="3.5" fill="#fff" />
              <path d="M-4 14 L0 22 L4 14 Z" fill="#e4a943" />
            </g>
            <rect x="64" y="40" width="96" height="24" rx="12" fill="#4d7c0f" />
            <text x="112" y="55" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">SCALE READY ↑</text>
          </svg>
        )}
      </div>

      <div className="ind-stage__bottom">
        <span>{industry.visualTitle}</span>
        <span>AUTOMATEMIND / {industry.number}</span>
      </div>
    </div>
  )
}

export function IndustriesHeroMotion() {
  return (
    <div className="ind-compass" aria-hidden="true">
      <div className="ind-compass__head">
        <span>SECTOR ARCHITECTURE</span>
        <span className="ind-compass__live"><i />8 INDUSTRIES</span>
      </div>

      <div className="ind-compass__stage">
        <svg className="ind-compass__lines" viewBox="0 0 440 280">
          <line x1="220" y1="140" x2="78" y2="46" />
          <line x1="220" y1="140" x2="362" y2="46" />
          <line x1="220" y1="140" x2="62" y2="140" />
          <line x1="220" y1="140" x2="378" y2="140" />
          <line x1="220" y1="140" x2="78" y2="234" />
          <line x1="220" y1="140" x2="362" y2="234" />
          <circle className="ind-compass__pulse-dot" cx="149" cy="93" r="3.5" />
          <circle className="ind-compass__pulse-dot ind-compass__pulse-dot--2" cx="291" cy="93" r="3.5" />
          <circle className="ind-compass__pulse-dot ind-compass__pulse-dot--3" cx="291" cy="187" r="3.5" />
        </svg>

        <div className="ind-compass__ring ind-compass__ring--lg" />
        <div className="ind-compass__ring ind-compass__ring--md" />

        <div className="ind-compass__center">
          <strong>8+</strong>
          <span>SECTORS</span>
        </div>

        <span className="ind-compass__tag ind-compass__tag--1"><i>+</i>Healthcare</span>
        <span className="ind-compass__tag ind-compass__tag--2"><i>↗</i>E-commerce</span>
        <span className="ind-compass__tag ind-compass__tag--3"><i>⌂</i>Real Estate</span>
        <span className="ind-compass__tag ind-compass__tag--4"><i>⚡</i>Startups</span>
        <span className="ind-compass__tag ind-compass__tag--5"><i>⚙</i>Logistics</span>
        <span className="ind-compass__tag ind-compass__tag--6"><i>★</i>Hospitality</span>
      </div>

      <div className="ind-compass__foot">
        <span>BUILT AROUND YOUR REALITY</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </div>
  )
}
