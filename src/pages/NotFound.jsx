import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="not-found" style={{ background: 'var(--bg)', flexDirection: 'column', gap: 0 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div className="not-found-number">404</div>
        <div className="section-badge" style={{ margin: '0 auto 24px' }}>Page Not Found</div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, color: 'var(--text)', marginBottom: 16 }}>
          Oops! You've wandered off.
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 460, margin: '0 auto 40px', lineHeight: 1.75 }}>
          The page you're looking for doesn't exist or has been moved. Let's get you back to better smiles.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary btn-lg">
            <Home size={18} />
            Back to Home
          </Link>
          <Link to="/appointment" className="btn btn-secondary btn-lg">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  )
}
