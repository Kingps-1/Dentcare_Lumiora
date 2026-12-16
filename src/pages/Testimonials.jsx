import TestimonialsSection from '../sections/TestimonialsSection'
import StatsSection from '../sections/StatsSection'
import ScrollReveal from '../components/ScrollReveal'
import CTASection from '../sections/CTASection'

export default function Testimonials() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Patient Stories</div>
              <h1 className="page-title">Real <span className="text-gradient">Smiles</span></h1>
              <p className="page-subtitle">Thousands of patients have transformed their lives at Lumiora. Read their genuine stories.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <TestimonialsSection />
      <StatsSection />
      <CTASection />
    </>
  )
}
