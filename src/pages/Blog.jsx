import BlogSection from '../sections/BlogSection'
import ScrollReveal from '../components/ScrollReveal'
import CTASection from '../sections/CTASection'

export default function Blog() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Dental Insights</div>
              <h1 className="page-title">Our <span className="text-gradient">Blog</span></h1>
              <p className="page-subtitle">Expert tips, treatment guides and oral health education from our dental professionals.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <BlogSection />
      <CTASection />
    </>
  )
}
