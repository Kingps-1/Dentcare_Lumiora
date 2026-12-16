import DoctorsSection from '../sections/DoctorsSection'
import CTASection from '../sections/CTASection'
import ScrollReveal from '../components/ScrollReveal'

export default function Doctors() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Our Team</div>
              <h1 className="page-title">Meet Our <span className="text-gradient">Specialists</span></h1>
              <p className="page-subtitle">
                Over 50 board-certified dental professionals dedicated to your healthiest, most beautiful smile.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <DoctorsSection />
      <CTASection />
    </>
  )
}
