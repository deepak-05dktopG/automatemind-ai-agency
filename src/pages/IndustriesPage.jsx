import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { IndustriesHeroSection, IndustriesExplorerSection } from '../components/sections/IndustriesSections'

export function IndustriesPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined

    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <div className="industries-page">
      <IndustriesHeroSection />
      <IndustriesExplorerSection />
    </div>
  )
}
