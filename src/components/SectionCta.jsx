import { Link } from 'react-router-dom'
import './SectionCta.css'

export default function SectionCta({ to, children }) {
  return (
    <div className="section-cta">
      <Link to={to} className="section-cta-link">
        {children}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  )
}
