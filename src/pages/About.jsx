import ScrollReveal from '../components/ScrollReveal'
import { Shield, Award, Heart, Users, Target, Lightbulb } from 'lucide-react'
import heroImg from '../assets/images/hero.jpg'
import receptionImg from '../assets/images/reception.jpg'
import CTASection from '../sections/CTASection'

const values = [
  { icon: <Heart size={22} />, title: 'Patient First', desc: 'Every decision we make starts and ends with your wellbeing and comfort in mind.' },
  { icon: <Shield size={22} />, title: 'Integrity', desc: 'Transparent pricing, honest diagnoses and no upselling — ever.' },
  { icon: <Award size={22} />, title: 'Excellence', desc: 'We hold ourselves to the highest clinical and service standards in the industry.' },
  { icon: <Users size={22} />, title: 'Inclusivity', desc: 'Dental care for every family, every age and every background.' },
  { icon: <Target size={22} />, title: 'Precision', desc: 'Advanced diagnostics and planning for predictable, long-lasting results.' },
  { icon: <Lightbulb size={22} />, title: 'Innovation', desc: 'Constantly adopting the latest technology to improve your outcomes.' },
]

const milestones = [
  { year: '2006', title: 'Founded in Mumbai', desc: 'Started with a single chair and a vision to transform dental care.' },
  { year: '2010', title: 'First Major Expansion', desc: 'Opened our flagship multi-specialty clinic in South Mumbai.' },
  { year: '2015', title: 'NABH Accreditation', desc: 'Received India\'s highest dental facility quality accreditation.' },
  { year: '2019', title: 'Digital Dentistry Suite', desc: 'Launched India\'s first fully integrated AI-powered diagnostic suite.' },
  { year: '2022', title: '10,000 Smiles', desc: 'Celebrated our 10,000th successfully treated patient.' },
  { year: '2025', title: 'Lumiora 2.0', desc: 'Complete brand refresh and clinic expansion to 5 locations.' },
]

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Our Story</div>
              <h1 className="page-title">About <span className="text-gradient">Lumiora</span></h1>
              <p className="page-subtitle">
                Born from a passion to make world-class dental care accessible, comfortable and genuinely transformative.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="features-grid">
            <ScrollReveal direction="left">
              <div className="features-image" style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                <img src={heroImg} alt="Lumiora Mission" style={{ width: '100%', height: 480, objectFit: 'cover' }} />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div>
                <div className="section-badge">Our Mission</div>
                <h2 className="section-title" style={{ textAlign: 'left' }}>
                  Dentistry That <span>Transforms Lives</span>
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 20 }}>
                  At Lumiora, we believe a healthy smile is the foundation of confidence. Since 2006, we've been redefining what dental care looks and feels like — combining clinical excellence with genuine warmth.
                </p>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Our team of over 50 specialists uses the most advanced dental technology available anywhere in the world, yet our approach remains deeply human — listening, educating and partnering with each patient on their unique smile journey.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <ScrollReveal>
              <div className="section-badge">Our Values</div>
              <h2 className="section-title">What We <span>Stand For</span></h2>
              <p className="section-desc">The principles that guide every interaction, every procedure and every decision we make.</p>
            </ScrollReveal>
          </div>
          <div className="about-values-grid">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="feature-item" style={{ flexDirection: 'column', textAlign: 'center', padding: 32 }}>
                  <div className="feature-icon" style={{ margin: '0 auto 16px' }}>{v.icon}</div>
                  <div className="feature-title" style={{ marginBottom: 8 }}>{v.title}</div>
                  <div className="feature-desc">{v.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <ScrollReveal>
              <div className="section-badge">Our Journey</div>
              <h2 className="section-title">19 Years of <span>Excellence</span></h2>
            </ScrollReveal>
          </div>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {milestones.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 80}>
                <div style={{ display: 'flex', gap: 24, marginBottom: 32, alignItems: 'flex-start' }}>
                  <div style={{ flexShrink: 0, width: 80, height: 80, borderRadius: 'var(--radius-full)', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.9rem' }}>{m.year}</div>
                  <div className="feature-item" style={{ flex: 1, padding: '20px 24px' }}>
                    <div className="feature-title" style={{ marginBottom: 8 }}>{m.title}</div>
                    <div className="feature-desc">{m.desc}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
