import FAQSection from '../sections/FAQSection'
import ScrollReveal from '../components/ScrollReveal'
import CTASection from '../sections/CTASection'

export default function FAQ() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Got Questions?</div>
              <h1 className="page-title">Frequently Asked <span className="text-gradient">Questions</span></h1>
              <p className="page-subtitle">Everything you need to know before your first visit. Still have questions? We're here to help.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <FAQSection />
      <CTASection />
    </>
  )
}
