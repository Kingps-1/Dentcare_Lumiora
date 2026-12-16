import ServicesSection from '../sections/ServicesSection'
import ProcessSection from '../sections/ProcessSection'
import CTASection from '../sections/CTASection'
import ScrollReveal from '../components/ScrollReveal'

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>What We Offer</div>
              <h1 className="page-title">Our <span className="text-gradient">Services</span></h1>
              <p className="page-subtitle">
                Comprehensive dental care across 8 specialties, using the most advanced technology available.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </>
  )
}
