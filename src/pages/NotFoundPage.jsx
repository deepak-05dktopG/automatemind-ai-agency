import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">404 — PAGE NOT FOUND</span>
        <h1>We couldn’t find that page.</h1>
        <p>The link may be outdated, or the page may have moved.</p>
        <Link className="button primary-button" to="/">Return to the homepage</Link>
      </div>
    </section>
  )
}
