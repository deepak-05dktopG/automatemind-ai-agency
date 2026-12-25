import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  getRouteMetadata,
  normalizePath,
  SITE_URL,
  SOCIAL_IMAGE,
} from '../seo/routeMetadata'

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = normalizePath(pathname)
    const metadata = getRouteMetadata(path)
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`

    document.title = metadata.title
    setMeta('name', 'description', metadata.description)
    setMeta('property', 'og:title', metadata.title)
    setMeta('property', 'og:description', metadata.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', SOCIAL_IMAGE)
    setMeta('property', 'og:image:alt', 'AutomateMind — AI automation and software')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', metadata.title)
    setMeta('name', 'twitter:description', metadata.description)
    setMeta('name', 'twitter:image', SOCIAL_IMAGE)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!metadata.noindex) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = canonicalUrl
    } else {
      canonical?.remove()
    }

    let robots = document.head.querySelector('meta[name="robots"]')
    if (metadata.noindex) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.appendChild(robots)
      }
      robots.content = 'noindex, follow'
    } else {
      robots?.remove()
    }
  }, [pathname])

  return null
}
