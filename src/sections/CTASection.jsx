import { Link } from 'react-router-dom'
import { Calendar, Phone } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="container">
        <ScrollReveal>
          <div className="cta-content">
            <div className="section-badge" style={{ background: 'rgba(14,165,233,0.15)', borderColor: 'rgba(14,165,233,0.3)', color: '#38BDF8', margin: '0 auto 24px' }}>
              Get Started Today
            </div>
            <h2 className="cta-title">
              Ready for Your<br />
              <span className="text-gradient">Perfect Smile?</span>
            </h2>
            <p className="cta-desc">
              Book your appointment today and take the first step towards a healthier, brighter smile. New patients receive a complimentary consultation.
            </p>
            <div className="cta-buttons">
              <Link to="/appointment" className="btn btn-primary btn-lg">
                <Calendar size={18} />
                Book Free Consultation
              </Link>
              <a href="tel:+919876543210" className="btn btn-secondary btn-lg" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.25)' }}>
                <Phone size={18} />
                Call +91 98765 43210
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
