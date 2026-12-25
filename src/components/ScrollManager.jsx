import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import './ScrollManager.css'

const HEADER_OFFSET = 84

function smoothScrollToY(targetY) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: reduced ? 'auto' : 'smooth',
  })
}

function scrollToElement(el) {
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  smoothScrollToY(y)
}

export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const barRef = useRef(null)
  const prevPathRef = useRef(pathname)

  // 1. Track page scroll progress on top hairline bar
  useEffect(() => {
    let rafId = 0

    const updateBar = () => {
      rafId = 0
      if (!barRef.current) return
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      barRef.current.style.transform = `scaleX(${ratio})`
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBar)
      }
    }

    updateBar()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [pathname])

  // 2. Smooth scroll to top on page change, or smoothly to #hash target
  useEffect(() => {
    const isNewPage = prevPathRef.current !== pathname
    prevPathRef.current = pathname

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id)
        if (target) {
          scrollToElement(target)
        } else if (isNewPage) {
          smoothScrollToY(0)
        }
      }, 60)
      return () => window.clearTimeout(timer)
    }

    if (isNewPage) {
      smoothScrollToY(0)
    }

    return undefined
  }, [pathname, hash])

  // 3. Intercept in-page anchor clicks (#section-id) for smooth offset scrolling
  useEffect(() => {
    const onClick = (event) => {
      const anchor = event.target.closest?.('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const target = document.getElementById(decodeURIComponent(href.slice(1)))
      if (!target) return

      event.preventDefault()
      window.history.pushState(null, '', href)
      scrollToElement(target)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  )
}

export default ScrollManager
