import { useEffect, useRef } from 'react'
import './HowItWorksMotionGraphic.css'

const steps = [
  { number: '01', title: 'Tell Us', text: 'You share what feels slow, repetitive, or harder than it should be.', x: 44, y: 159, icon: 'message' },
  { number: '02', title: 'Understand', text: 'We learn how your team works today and where the friction begins.', x: 229, y: 66, icon: 'search' },
  { number: '03', title: 'Find the Opportunity', text: 'Together, we choose the change that can make the biggest difference.', x: 414, y: 159, icon: 'spark' },
  { number: '04', title: 'Build & Connect', text: 'We shape the solution around your people, process, and existing tools.', x: 599, y: 66, icon: 'connect' },
  { number: '05', title: 'Launch & Improve', text: 'You put it to work, and we keep refining what makes your business stronger.', x: 784, y: 159, icon: 'launch' },
]

const pathData = 'M44 159 C105 159 154 66 229 66 S344 159 414 159 S529 66 599 66 S714 159 784 159 C840 159 881 111 920 100'
const fragments = [
  '<i class="bub"><b></b><b></b><b></b></i><i class="sig"></i>',
  '<i class="gl"></i>' + [
    [37, -18, 22, -30, -20, -14],
    [34, -6, 16, -34, 10, 12],
    [36, 6, 20, -28, 26, -9],
    [32.5, 18, 13, -33, 2, 16],
  ].map((fragment, index) =>
    `<i class="fr" style="--x:${fragment[0]};--y:${fragment[1]};--w:${fragment[2]};--ox:${fragment[3]};--oy:${fragment[4]};--or:${fragment[5]}deg;--dl:${.15 + index * .18}"></i>`,
  ).join(''),
  '<i class="spot"></i><i class="dm"></i><i class="pr"></i>',
  [
    [26, -6, -30, -18, -25, .1],
    [39, -6, 20, -22, 30, .3],
    [39, 7, 24, 20, -20, .5],
  ].map(fragment =>
    `<i class="tl" style="--x:${fragment[0]};--y:${fragment[1]};--ox:${fragment[2]};--oy:${fragment[3]};--or:${fragment[4]}deg;--dl:${fragment[5]}"></i>`,
  ).join('') + '<i class="lk" style="--x:32;--y:-6"></i><i class="lk v" style="--x:39;--y:0"></i><i class="tr"></i>',
  '<i class="core"></i><i class="rg" style="--dl:0"></i><i class="rg" style="--dl:.7"></i><i class="rg" style="--dl:1.4"></i>',
]

export function HowItWorksMotionGraphic() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const track = root?.querySelector('.track')
    const svg = root?.querySelector('.p')
    const mascot = root?.querySelector('.mas')
    const mascotInner = root?.querySelector('.mi')
    const overlay = root?.querySelector('#ov')
    const maskPath = root?.querySelector('#mk')
    const basePath = root?.querySelector('#base')
    const head = root?.querySelector('#head')
    const endGlow = root?.querySelector('#endg')
    const mask = root?.querySelector('#mkm')
    if (!root || !track || !svg || !mascot || !mascotInner || !overlay || !maskPath || !basePath || !head || !endGlow || !mask) return undefined

    const stageElements = [...track.querySelectorAll('.step')]
    const effects = stageElements.map((step, index) => {
      const effect = document.createElement('div')
      effect.className = `fx fx${index + 1}`
      effect.innerHTML = fragments[index]
      track.appendChild(effect)
      return effect
    })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pathLength = 1
    let stageDistances = []
    let mascotPositions = []
    let currentScale = 1
    let isDesktopLayout = true
    let targetProgress = 0
    let displayProgress = 0
    let currentStep = -1
    let hasFinished = false
    let frameId = 0
    let resizeFrameId = 0
    let gestureTimer = 0
    let isScrolling = false
    let scrollIdleTimer = 0

    const setMascotTransform = (x, y, opacity = 1) => {
      mascot.style.transform = `translate(${x}px,${y}px)`
      mascot.style.opacity = String(opacity)
    }

    const section = root.closest('.homepage-how-it-works') || root

    const computeScrollTarget = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight || 800
      const scrollDistance = rect.height - vh
      if (scrollDistance <= 1) {
        const startTop = vh * 0.85
        const endBottom = vh * 0.58
        const total = Math.max(180, startTop - (endBottom - rect.height))
        return Math.min(1, Math.max(0, (startTop - rect.top) / total))
      }
      // 0% until section pins to top (rect.top <= 0), 100% right before it un-sticks
      const raw = -rect.top / scrollDistance
      return Math.min(1, Math.max(0, raw))
    }

    const drawFrame = (p) => {
      const clamped = Math.min(1, Math.max(0, p))
      const dist = clamped * pathLength
      maskPath.style.strokeDashoffset = String(pathLength * (1 - clamped))

      const point = maskPath.getPointAtLength(dist)
      head.setAttribute('transform', `translate(${point.x} ${point.y})`)
      head.setAttribute('opacity', clamped > 0.002 && clamped < 0.998 ? '1' : '0')

      // Determine how many steps have been reached at this scroll progress
      let nextStep = -1
      for (let i = 0; i < stageDistances.length; i += 1) {
        if (i === 0 ? clamped > 0.01 : dist >= stageDistances[i]) {
          nextStep = i
        }
      }

      // Sync step .on and effect .go classes bi-directionally (scroll down reveals, scroll up rewinds)
      if (nextStep !== currentStep) {
        for (let i = 0; i < stageElements.length; i += 1) {
          const active = i <= nextStep
          stageElements[i].classList.toggle('on', active)
          effects[i].classList.toggle('go', active)
        }

        if (nextStep >= 0 && nextStep !== currentStep) {
          mascotInner.className = `mi g${nextStep + 1}`
          window.clearTimeout(gestureTimer)
          gestureTimer = window.setTimeout(() => {
            if (!isScrolling) mascotInner.className = 'mi'
          }, 1400)
        } else if (nextStep < 0) {
          mascotInner.className = 'mi'
        }

        currentStep = nextStep
      }

      // Position mascot strictly along the SVG path driven by scroll progress
      const px = point.x / currentScale
      const py = point.y / currentScale
      const bob = clamped > 0 && clamped < 1 ? Math.sin(clamped * Math.PI * 10) * 6 : 0
      if (isDesktopLayout) {
        setMascotTransform(px, py - 34 + bob, clamped > 0.005 ? 1 : 0)
      } else {
        const activeIdx = Math.max(0, nextStep)
        const dir = activeIdx % 2 ? -1 : 1
        setMascotTransform(px + dir * 56, py + bob, clamped > 0.005 ? 1 : 0)
      }

      const nowFinished = clamped >= 0.99
      if (nowFinished !== hasFinished) {
        hasFinished = nowFinished
        track.classList.toggle('fin', hasFinished)
        endGlow.setAttribute('opacity', hasFinished ? '1' : '0')
      }
    }

    const layout = () => {
      const trackRect = track.getBoundingClientRect()
      const width = trackRect.width || 1
      const height = trackRect.height || 1
      isDesktopLayout = width >= 760
      const viewWidth = isDesktopLayout ? 960 : width
      const viewHeight = isDesktopLayout ? 330 : height
      currentScale = viewWidth / width

      svg.setAttribute('viewBox', `0 0 ${viewWidth} ${viewHeight}`)

      const dots = stageElements.map((step) => {
        const rect = step.querySelector('.dot').getBoundingClientRect()
        return {
          x: rect.left + rect.width / 2 - trackRect.left,
          y: rect.top + rect.height / 2 - trackRect.top,
        }
      })
      const path = isDesktopLayout
        ? pathData
        : `M${dots[0].x} ${dots[0].y} V${dots[4].y}`

      ;[basePath, overlay, maskPath].forEach((element) => element.setAttribute('d', path))
      const dashArray = isDesktopLayout ? '6 7' : '5 7'
      basePath.setAttribute('stroke-dasharray', dashArray)
      overlay.setAttribute('stroke-dasharray', dashArray)
      mask.setAttribute('width', String(viewWidth))
      mask.setAttribute('height', String(viewHeight))

      pathLength = maskPath.getTotalLength() || 1
      maskPath.style.strokeDasharray = String(pathLength)
      stageDistances = dots.map((dot) => {
        let closestLength = 0
        let closestDistance = Infinity
        for (let length = 0; length <= pathLength; length += pathLength / 400) {
          const point = maskPath.getPointAtLength(length)
          const distance = (point.x - dot.x * currentScale) ** 2 + (point.y - dot.y * currentScale) ** 2
          if (distance < closestDistance) {
            closestDistance = distance
            closestLength = length
          }
        }
        return closestLength
      })
      for (let index = 1; index < stageDistances.length; index += 1) {
        stageDistances[index] = Math.max(stageDistances[index], stageDistances[index - 1] + pathLength * 0.08)
      }

      mascotPositions = dots.map((dot, index) => {
        const direction = isDesktopLayout ? 1 : index % 2 ? -1 : 1
        const position = isDesktopLayout
          ? { x: dot.x, y: dot.y - 34 * currentScale }
          : { x: dot.x + direction * 64 * currentScale, y: dot.y + 58 * currentScale }
        return {
          ...position,
          direction,
          dx: ((dot.x - position.x) / currentScale) * direction,
          dy: (dot.y - position.y) / currentScale,
        }
      })
      effects.forEach((effect, index) => {
        const position = mascotPositions[index]
        effect.style.left = `${position.x}px`
        effect.style.top = `${position.y}px`
        effect.style.transform = `scaleX(${position.direction})`
        effect.style.setProperty('--dx', String(position.dx))
        effect.style.setProperty('--dy', String(position.dy))
      })

      const endpoint = maskPath.getPointAtLength(pathLength)
      endGlow.setAttribute('cx', String(endpoint.x))
      endGlow.setAttribute('cy', String(endpoint.y))

      if (reducedMotion) {
        displayProgress = 1
        targetProgress = 1
        drawFrame(1)
        return
      }

      targetProgress = computeScrollTarget()
      displayProgress = targetProgress
      drawFrame(displayProgress)
    }

    const tick = () => {
      const diff = targetProgress - displayProgress
      if (Math.abs(diff) < 0.0008) {
        displayProgress = targetProgress
        drawFrame(displayProgress)
        frameId = 0
        return
      }
      displayProgress += diff * 0.16
      drawFrame(displayProgress)
      frameId = window.requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (reducedMotion) return
      isScrolling = true
      track.classList.remove('off')
      window.clearTimeout(scrollIdleTimer)
      scrollIdleTimer = window.setTimeout(() => {
        isScrolling = false
        track.classList.add('off')
      }, 180)

      targetProgress = computeScrollTarget()
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
        window.cancelAnimationFrame(resizeFrameId)
        resizeFrameId = window.requestAnimationFrame(layout)
      })

    resizeObserver?.observe(track)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    layout()
    document.fonts?.ready.then(layout)

    // Start paused until the user scrolls
    if (!reducedMotion) {
      track.classList.add('off')
    }

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frameId)
      window.cancelAnimationFrame(resizeFrameId)
      window.clearTimeout(gestureTimer)
      window.clearTimeout(scrollIdleTimer)
      effects.forEach((effect) => effect.remove())
    }
  }, [])

  return (
    <div className="how-it-works-motion" ref={rootRef} aria-label="AutomateMind transformation workflow">
      <div className="track">
        <svg className="p" aria-hidden="true">
          <defs>
            <radialGradient id="hg">
              <stop offset="0" stopColor="#ffe9b0" />
              <stop offset=".4" stopColor="#e0b865" stopOpacity=".55" />
              <stop offset="1" stopColor="#d1a85d" stopOpacity="0" />
            </radialGradient>
            <mask id="mkm" maskUnits="userSpaceOnUse" x="0" y="0">
              <path id="mk" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
            </mask>
          </defs>
          <path id="base" fill="none" stroke="#d1a85d" strokeOpacity=".42" strokeWidth="1.4" />
          <path id="ov" fill="none" stroke="#efce85" strokeWidth="1.8" mask="url(#mkm)" />
          <circle id="endg" r="6" fill="url(#hg)" opacity="0" />
          <g id="head" opacity="0">
            <circle r="9" fill="url(#hg)" />
            <circle r="2.6" fill="#fff2cc" />
          </g>
        </svg>
        <ol className="steps">
          {steps.map((step) => (
            <li className="step" key={step.number} style={{ '--x': step.x, '--y': step.y }}>
              <i className="dot" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  {step.icon === 'message' && <><path d="M5 6.5h14v9H11l-4.5 3v-3H5z" /><path d="M8 10h8M8 12.8h5" /></>}
                  {step.icon === 'search' && <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4M8.5 10.5h4" /></>}
                  {step.icon === 'spark' && <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" /><path d="m18 15 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" /></>}
                  {step.icon === 'connect' && <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.9 7.5-3.8M8.2 13.1l7.5 3.8" /></>}
                  {step.icon === 'launch' && <><path d="M14 4c2.2-.6 4.1-.5 6 0 .5 1.9.6 3.8 0 6l-7.5 7.5-6-6z" /><path d="m9 15-3 1-2 4 4-2 1-3ZM14 8h.01" /><path d="m16 12 3 3" /></>}
                </svg>
              </i>
              <div className="tx">
                <span className="num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mas" aria-hidden="true">
          <div className="mi">
            <svg viewBox="0 0 100 120">
              <defs>
                <radialGradient id="mg" cx=".35" cy=".3" r=".85">
                  <stop offset="0" stopColor="#f6dc96" />
                  <stop offset="1" stopColor="#b78a3a" />
                </radialGradient>
              </defs>
              <ellipse cx="50" cy="116" rx="26" ry="4" fill="#000" opacity=".4" />
              <line x1="50" y1="22" x2="50" y2="9" stroke="#b78a3a" strokeWidth="2.5" />
              <circle cx="50" cy="7" r="4.5" fill="#fff0c4" />
              <rect className="al" x="12" y="72" width="11" height="25" rx="5.5" fill="url(#mg)" />
              <rect className="ar" x="77" y="72" width="11" height="25" rx="5.5" fill="url(#mg)" />
              <ellipse cx="40" cy="111" rx="9" ry="5" fill="#9b722c" />
              <ellipse cx="60" cy="111" rx="9" ry="5" fill="#9b722c" />
              <ellipse cx="50" cy="92" rx="25" ry="21" fill="url(#mg)" />
              <circle cx="50" cy="92" r="6" fill="#0f1a2a" />
              <circle cx="50" cy="92" r="2.5" fill="#9fe8ff" />
              <circle cx="14" cy="47" r="6" fill="#9b722c" />
              <circle cx="86" cy="47" r="6" fill="#9b722c" />
              <rect x="16" y="20" width="68" height="54" rx="26" fill="url(#mg)" />
              <ellipse cx="36" cy="28" rx="11" ry="4" fill="#fff" opacity=".3" transform="rotate(-20 36 28)" />
              <rect x="24" y="33" width="52" height="28" rx="14" fill="#0c1624" />
              <g className="ey">
                <ellipse cx="40" cy="47" rx="4.5" ry="6" fill="#a8f0ff" />
                <ellipse cx="60" cy="47" rx="4.5" ry="6" fill="#a8f0ff" />
                <path d="M44 55 Q50 60 56 55" stroke="#a8f0ff" fill="none" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
