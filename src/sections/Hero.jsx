import { Link } from 'react-router-dom'
import { Calendar, ArrowRight, Star, Shield } from 'lucide-react'
import heroImg from '../assets/images/hero.jpg'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img src={heroImg} alt="Lumiora Dental Clinic" className="hero-bg-image" />
        <div className="hero-gradient-overlay" />
      </div>

      <div className="hero-orbs">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container" style={{ width: '100%', position: 'relative', zIndex: 2 }}>
        <div className="hero-content">
          <div className="hero-badge">
            <Star size={12} fill="currentColor" />
            Rated #1 Dental Clinic in Mumbai 2024
          </div>

          <h1 className="hero-title">
            Your Smile.<br />
            <span className="hero-title-gradient">Our Passion.</span>
          </h1>

          <p className="hero-subtitle">
            Providing world-class dental care using advanced technology and compassionate professionals. Experience the future of dentistry today.
          </p>

          <div className="hero-buttons">
            <Link to="/appointment" className="btn btn-primary btn-lg">
              <Calendar size={18} />
              Book Appointment
            </Link>
            <Link to="/services" className="btn btn-secondary btn-lg" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.25)' }}>
              Explore Services
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number"><span>15K+</span></div>
              <div className="hero-stat-label">Happy Patients</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number"><span>18+</span></div>
              <div className="hero-stat-label">Years Experience</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number"><span>50+</span></div>
              <div className="hero-stat-label">Expert Dentists</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number"><span>4.9★</span></div>
              <div className="hero-stat-label">Patient Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="hero-float-card hero-float-card-1">
        <div className="hero-float-icon blue"><Shield size={22} /></div>
        <div>
          <div className="hero-float-label">Certified & Trusted</div>
          <div className="hero-float-value">ISO Certified Clinic</div>
        </div>
      </div>
    </section>
  )
}
