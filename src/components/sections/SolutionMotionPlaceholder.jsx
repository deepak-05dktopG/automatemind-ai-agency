export function SolutionMotionPlaceholder({ className = '', aspectRatio = '16 / 9' }) {
  return (
    <div
      className={`solution-motion-placeholder ${className}`.trim()}
      style={{ '--solution-motion-aspect-ratio': aspectRatio }}
      aria-hidden="true"
    />
  )
}
