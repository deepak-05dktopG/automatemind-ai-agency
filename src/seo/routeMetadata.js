export const SITE_URL = 'https://automate-mind.agency'
export const SOCIAL_IMAGE = `${SITE_URL}/social-share.png`

export const routeMetadata = {
  '/': {
    title: 'AI Automation Agency | AutomateMind',
    description: 'AutomateMind builds AI agents, chatbots, and workflow automation to reduce repetitive work and help businesses operate more smoothly.',
  },
  '/services': {
    title: 'AI Agent & Chatbot Development Services | AutomateMind',
    description: 'Explore AI agent development, chatbot development, workflow automation, business process automation, and custom software services.',
  },
  '/solutions': {
    title: 'Business Process & Workflow Automation | AutomateMind',
    description: 'Explore practical business process and workflow automation solutions built around the tasks, tools, and goals of your business.',
  },
  '/industries': {
    title: 'AI Automation for Industries | AutomateMind',
    description: 'See how practical AI automation, assistants, and connected workflows can support the everyday needs of different industries.',
  },
  '/how-we-work': {
    title: 'How We Deliver AI Automation | AutomateMind',
    description: 'Learn how AutomateMind understands your business needs, designs a practical solution, builds it with you, and improves it over time.',
  },
  '/about': {
    title: 'About AutomateMind | Practical AI Automation',
    description: 'AutomateMind explores AI, automation, and software with a curious, business-first approach focused on useful solutions for real work.',
  },
  '/contact': {
    title: 'Contact AutomateMind | Start an Automation Project',
    description: 'Tell AutomateMind what is slowing your business down. Start a conversation about AI agents, workflow automation, or custom software.',
  },
  '/mobile-preview': {
    title: 'Mobile Preview | AutomateMind',
    description: 'A private visual preview page for interface testing.',
    noindex: true,
  },
}

export const publicRoutes = Object.keys(routeMetadata).filter((path) => !routeMetadata[path].noindex)

export const notFoundMetadata = {
  title: 'Page Not Found | AutomateMind',
  description: 'The page you requested could not be found.',
  noindex: true,
}

export function normalizePath(pathname) {
  if (pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

export function getRouteMetadata(pathname) {
  const path = normalizePath(pathname)
  return routeMetadata[path] || notFoundMetadata
}
