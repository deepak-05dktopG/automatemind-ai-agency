import { useId } from 'react'
import { createMascotGraphicMarkup } from './mascotGraphicMarkup'

export function MascotGraphic({ variant = 'blue', className = '', label }) {
  const id = useId()
  const accessibleLabel = label || `${variant} AutomateMind mascot`

  return (
    <svg
      className={className}
      viewBox="0 0 100 120"
      role="img"
      aria-label={accessibleLabel}
      dangerouslySetInnerHTML={{ __html: createMascotGraphicMarkup(variant, id) }}
    />
  )
}
