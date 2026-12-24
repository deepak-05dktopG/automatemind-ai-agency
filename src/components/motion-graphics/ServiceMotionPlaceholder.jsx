import './ServiceMotionPlaceholder.css'

export function ServiceMotionPlaceholder({ children }) {
  return (
    <div className="service-motion-placeholder" aria-hidden="true">
      <div className="service-motion-placeholder__screen">
        {children}
      </div>
      <div className="service-motion-placeholder__stand" />
      <div className="service-motion-placeholder__base" />
    </div>
  )
}
