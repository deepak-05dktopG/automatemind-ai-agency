import agenticGraphicMarkup from './agentic-ai-motion.html?raw'
import { createMascotGraphicMarkup } from './mascotGraphicMarkup'

const mascotVariants = ['b', 'r', 'g']

function findGroupEnd(markup, start) {
  const groupTags = /<\/?g\b[^>]*>/g
  groupTags.lastIndex = start
  let depth = 0
  let match

  while ((match = groupTags.exec(markup))) {
    if (match[0].startsWith('</')) depth -= 1
    else depth += 1

    if (depth === 0) return groupTags.lastIndex
  }

  throw new Error('Could not find the Agentic AI mascot SVG group end')
}

function createMascot(variant) {
  const palette = { b: 'blue', r: 'red', g: 'green' }[variant]
  const markup = createMascotGraphicMarkup(palette, `agentic-${palette}`)
    .replaceAll('amw-armL', `armL armL-${variant}`)
    .replaceAll('amw-armR', `armR armR-${variant}`)
    .replaceAll('amw-eyes', `eyes eyes-${variant}`)

  return `<g class="ent ent-${variant}"><g class="fl fl-${variant}" filter="url(#shBot)"><g class="head head-${variant}"><svg x="-125" y="-150" width="250" height="300" viewBox="0 0 100 120" role="img" aria-label="${palette} AutomateMind mascot">${markup}</svg></g></g></g>`
}

function createAgenticGraphic() {
  let markup = agenticGraphicMarkup

  for (const variant of mascotVariants) {
    const groupStart = markup.indexOf(`<g class="ent ent-${variant}">`)
    if (groupStart < 0) {
      throw new Error(`Could not find the ${variant} Agentic AI mascot`)
    }

    const groupEnd = findGroupEnd(markup, groupStart)
    markup = `${markup.slice(0, groupStart)}${createMascot(variant)}${markup.slice(groupEnd)}`
  }

  return markup.replace(
    '</style>\n</head>',
    `
      .agentic-motion { width: 100%; height: 100%; max-width: none; }
      html, body { width: 100%; height: 100%; overflow: hidden; }
      </style>
    </head>`,
  )
}

export function AgenticAiMotionGraphic() {
  return (
    <div className="agentic-ai-motion-graphic">
      <iframe
        title="Agentic AI collaboration motion graphic"
        srcDoc={createAgenticGraphic()}
        loading="lazy"
        aria-label="Animated blue, red, and green AI agents collaborating to plan, execute, and verify a task"
      />
    </div>
  )
}
