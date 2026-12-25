import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { PassThrough } from 'node:stream'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { createServer } from 'vite'
import {
  getRouteMetadata,
  normalizePath,
  publicRoutes,
  routeMetadata,
  SITE_URL,
  SOCIAL_IMAGE,
} from '../src/seo/routeMetadata.js'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const outputRoot = path.join(projectRoot, 'dist')
const escapeAttribute = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

function replaceMarkedTag(html, marker, tag) {
  const pattern = new RegExp(`<meta data-seo="${marker}"[^>]*>`)
  return html.replace(pattern, tag)
}

function withRouteMetadata(template, pathname) {
  const pathName = normalizePath(pathname)
  const metadata = getRouteMetadata(pathName)
  const canonicalUrl = `${SITE_URL}${pathName === '/' ? '/' : pathName}`
  const title = escapeAttribute(metadata.title)
  const description = escapeAttribute(metadata.description)
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)

  html = replaceMarkedTag(html, 'description', `<meta data-seo="description" name="description" content="${description}">`)
  html = replaceMarkedTag(html, 'robots', `<meta data-seo="robots" name="robots" content="${metadata.noindex ? 'noindex, follow' : 'index, follow'}">`)
  html = html.replace(/<link data-seo="canonical"[^>]*>/, metadata.noindex
    ? ''
    : `<link data-seo="canonical" rel="canonical" href="${canonicalUrl}">`)
  html = replaceMarkedTag(html, 'og-title', `<meta data-seo="og-title" property="og:title" content="${title}">`)
  html = replaceMarkedTag(html, 'og-description', `<meta data-seo="og-description" property="og:description" content="${description}">`)
  html = replaceMarkedTag(html, 'og-type', '<meta data-seo="og-type" property="og:type" content="website">')
  html = replaceMarkedTag(html, 'og-url', `<meta data-seo="og-url" property="og:url" content="${canonicalUrl}">`)
  html = replaceMarkedTag(html, 'og-image', `<meta data-seo="og-image" property="og:image" content="${SOCIAL_IMAGE}">`)
  html = replaceMarkedTag(html, 'og-image-alt', '<meta data-seo="og-image-alt" property="og:image:alt" content="AutomateMind — AI automation and software">')
  html = replaceMarkedTag(html, 'twitter-card', '<meta data-seo="twitter-card" name="twitter:card" content="summary_large_image">')
  html = replaceMarkedTag(html, 'twitter-title', `<meta data-seo="twitter-title" name="twitter:title" content="${title}">`)
  html = replaceMarkedTag(html, 'twitter-description', `<meta data-seo="twitter-description" name="twitter:description" content="${description}">`)
  html = replaceMarkedTag(html, 'twitter-image', `<meta data-seo="twitter-image" name="twitter:image" content="${SOCIAL_IMAGE}">`)
  return html
}

function renderApp(element) {
  return new Promise((resolve, reject) => {
    const chunks = []
    const output = new PassThrough()
    let renderError
    let timeout

    output.on('data', (chunk) => chunks.push(chunk))
    output.on('error', reject)
    output.on('end', () => {
      clearTimeout(timeout)
      if (renderError) reject(renderError)
      else resolve(Buffer.concat(chunks).toString('utf8'))
    })

    let stream
    stream = renderToPipeableStream(element, {
      onAllReady() {
        clearTimeout(timeout)
        stream.pipe(output)
      },
      onShellError(error) {
        clearTimeout(timeout)
        reject(error)
      },
      onError(error) {
        renderError = error
      },
    })
    timeout = setTimeout(() => {
      stream.abort()
      reject(new Error('Timed out while prerendering a route'))
    }, 15000)
  })
}

const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.js'),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { AppRoutes } = await vite.ssrLoadModule('/src/App.jsx')
  const template = await readFile(path.join(outputRoot, 'index.html'), 'utf8')
  const routes = [...publicRoutes, ...Object.keys(routeMetadata).filter((route) => routeMetadata[route].noindex)]

  for (const route of routes) {
    const appMarkup = await renderApp(
      React.createElement(
        StaticRouter,
        { location: route },
        React.createElement(AppRoutes),
      ),
    )
    const document = withRouteMetadata(template, route)
    const prerenderedDocument = document.replace(
      '<div id="root"></div>',
      `<div id="root">${appMarkup}</div>`,
    )

    if (prerenderedDocument === document) {
      throw new Error(`Could not find the #root mount point while prerendering ${route}`)
    }

    const routeDirectory = route === '/' ? outputRoot : path.join(outputRoot, route.slice(1))
    await mkdir(routeDirectory, { recursive: true })
    await writeFile(path.join(routeDirectory, 'index.html'), prerenderedDocument)
    console.log(`Prerendered ${route}`)
  }
} finally {
  await vite.close()
}
