import { Link } from 'react-router-dom'
import { Sparkles, Zap, Heart, AlertCircle, Baby, ArrowRight, Clock } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const services = [
  {
    icon: <Sparkles size={24} />,
    title: 'Teeth Cleaning',
    desc: 'Professional cleaning to remove plaque, tartar and stains for a fresh, healthy smile.',
    price: '₹1,500',
    duration: '45 min',
  },
  {
    icon: <Zap size={24} />,
    title: 'Dental Implants',
    desc: 'Permanent tooth replacement with titanium implants that look and feel completely natural.',
    price: '₹25,000',
    duration: '2–3 hrs',
  },
  {
    icon: <Heart size={24} />,
    title: 'Root Canal',
    desc: 'Pain-free root canal therapy using advanced rotary instruments and digital imaging.',
    price: '₹6,000',
    duration: '1–2 hrs',
  },
  {
    icon: <AlertCircle size={24} />,
    title: 'Braces',
    desc: 'Modern orthodontic solutions including metal, ceramic and invisible clear aligners.',
    price: '₹35,000',
    duration: '18+ months',
  },
  {
    icon: <Sparkles size={24} />,
    title: 'Teeth Whitening',
    desc: 'Professional laser whitening to brighten your smile by up to 8 shades in one session.',
    price: '₹4,500',
    duration: '60 min',
  },
  {
    icon: <Heart size={24} />,
    title: 'Smile Makeover',
    desc: 'Complete aesthetic transformation combining veneers, whitening and shaping.',
    price: '₹80,000',
    duration: '2–4 visits',
  },
  {
    icon: <AlertCircle size={24} />,
    title: 'Emergency Care',
    desc: '24/7 emergency dental services for toothaches, fractures and urgent treatments.',
    price: '₹2,000',
    duration: '30–90 min',
  },
  {
    icon: <Baby size={24} />,
    title: 'Pediatric Dentistry',
    desc: 'Child-friendly dental care in a fun, comfortable and anxiety-free environment.',
    price: '₹1,200',
    duration: '30–60 min',
  },
]

export default function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Our Services</div>
            <h2 className="section-title">
              Comprehensive <span>Dental Care</span>
            </h2>
            <p className="section-desc">
              From routine cleanings to complex smile makeovers, we offer the full spectrum of dental treatments using the latest technology.
            </p>
          </ScrollReveal>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 60}>
              <div className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
                <div className="service-meta">
                  <span className="service-price">{s.price}</span>
                  <span className="service-duration">
                    <Clock size={12} />
                    {s.duration}
                  </span>
                </div>
                <Link to="/appointment" className="service-btn">
                  Book Now <ArrowRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
