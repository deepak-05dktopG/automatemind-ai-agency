import agentServiceGraphic from './ai-agent-service.html?raw'
import { createMascotGraphicMarkup } from './mascotGraphicMarkup'

function findSvgGroupEnd(markup, start) {
  const groupTags = /<\/?g\b[^>]*>/g
  groupTags.lastIndex = start
  let depth = 0
  let match

  while ((match = groupTags.exec(markup))) {
    if (match[0].startsWith('</')) depth -= 1
    else depth += 1

    if (depth === 0) return groupTags.lastIndex
  }

  throw new Error('Could not find the service mascot SVG group end')
}

function buildAgentServiceGraphic(variant) {
  const groupStart = agentServiceGraphic.indexOf('<g transform="translate(640 450)">')
  if (groupStart < 0) {
    throw new Error('Could not find the service mascot SVG group')
  }

  const groupEnd = findSvgGroupEnd(agentServiceGraphic, groupStart)
  const mascot = `
    <g transform="translate(640 450)">
      <svg class="amw-float" x="-175" y="-210" width="350" height="420" viewBox="0 0 100 120" role="img" aria-label="${variant} AutomateMind mascot">
        ${createMascotGraphicMarkup(variant, `service-agent-${variant}`)}
      </svg>
    </g>
  `

  return `${agentServiceGraphic.slice(0, groupStart)}${mascot}${agentServiceGraphic.slice(groupEnd)}`
}

export function AgentWorkflowMotionGraphic({ variant = 'blue' }) {
  return (
    <iframe
      className="ai-agent-service-motion-graphic"
      title={`${variant} AI workflow animation`}
      srcDoc={buildAgentServiceGraphic(variant)}
      loading="lazy"
      aria-label="Animated AI workflow showing requests understood, context gathered, tools used, and outcomes verified"
    />
  )
}
