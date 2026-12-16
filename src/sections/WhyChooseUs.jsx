import { Shield, Clock, Award, HeartHandshake, Microscope, Smile } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import consultImg from '../assets/images/consultation.jpg'

const features = [
  {
    icon: <Shield size={22} />,
    title: 'Advanced Technology',
    desc: 'Digital X-rays, 3D scanning, laser dentistry and AI-powered diagnostics for precise, painless treatments.',
  },
  {
    icon: <HeartHandshake size={22} />,
    title: 'Compassionate Care',
    desc: 'Our team treats every patient like family, ensuring comfort and transparency throughout your journey.',
  },
  {
    icon: <Award size={22} />,
    title: 'Award-Winning Specialists',
    desc: 'Board-certified dentists with decades of experience and international training credentials.',
  },
  {
    icon: <Clock size={22} />,
    title: 'Flexible Appointments',
    desc: 'Easy online booking, same-day appointments and weekend slots for your convenience.',
  },
  {
    icon: <Microscope size={22} />,
    title: 'Sterile Environment',
    desc: 'Hospital-grade sterilization protocols and clean-room standards in every treatment room.',
  },
  {
    icon: <Smile size={22} />,
    title: 'Guaranteed Results',
    desc: 'We stand behind our work with a 2-year guarantee on all major dental procedures.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="features-grid">
          <ScrollReveal direction="left">
            <div className="features-visual">
              <div className="features-image">
                <img src={consultImg} alt="Premium dental consultation" />
              </div>
              <div className="features-badge">
                <div className="features-badge-number">18+</div>
                <div className="features-badge-text">Years of Excellence</div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div>
              <div className="section-badge">Why Choose Us</div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 32 }}>
                The Lumiora <span>Difference</span>
              </h2>
              <p className="section-desc" style={{ textAlign: 'left', marginBottom: 32 }}>
                We combine cutting-edge technology with a warm, human touch to deliver dental experiences that are comfortable, effective, and truly transformative.
              </p>
              <div className="features-list">
                {features.map((f, i) => (
                  <div key={f.title} className="feature-item" style={{ transitionDelay: `${i * 60}ms` }}>
                    <div className="feature-icon">{f.icon}</div>
                    <div>
                      <div className="feature-title">{f.title}</div>
                      <div className="feature-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
