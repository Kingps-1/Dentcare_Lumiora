import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, MessageCircle, Share2, Users, PlayCircle } from 'lucide-react'
import logoImg from '../assets/images/logo-transparent.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logoImg} alt="Lumiora" style={{ height: '48px', width: 'auto', display: 'block' }} />
            </Link>
            <p className="footer-tagline">
              Bright Smiles. Trusted Care. Providing world-class dental care using advanced technology and compassionate professionals since 2008.
            </p>
            <div className="footer-socials">
              {[Globe, MessageCircle, Share2, Users, PlayCircle].map((Icon, i) => (
                <a key={i} href="#" className="footer-social" aria-label="Social media">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginBottom: 8, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Newsletter</p>
              <div className="newsletter-form">
                <input type="email" className="newsletter-input" placeholder="your@email.com" />
                <button className="newsletter-btn">Subscribe</button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <div className="footer-links">
              {[['Home', '/'], ['About Us', '/about'], ['Our Services', '/services'], ['Our Doctors', '/doctors'], ['Gallery', '/gallery'], ['Appointment', '/appointment']].map(([label, path]) => (
                <Link key={path} to={path}>{label}</Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-col-title">Services</h4>
            <div className="footer-links">
              {['Teeth Cleaning', 'Dental Implants', 'Root Canal', 'Braces', 'Teeth Whitening', 'Smile Makeover', 'Emergency Care', 'Pediatric Dentistry'].map(s => (
                <Link key={s} to="/services">{s}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-col-title">Contact Us</h4>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <span>123 Lumiora Plaza, Health Street, Mumbai 400001, India</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <span>hello@lumiora.in</span>
            </div>
            <div style={{ marginTop: 16, padding: '16px', background: 'rgba(14,165,233,0.08)', borderRadius: 12, border: '1px solid rgba(14,165,233,0.15)' }}>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Working Hours</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', marginBottom: 2 }}>Mon – Sat: 9AM – 8PM</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)' }}>Sunday: 10AM – 4PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">© {new Date().getFullYear()} Lumiora Dental Clinic. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
