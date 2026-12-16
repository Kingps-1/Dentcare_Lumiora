import GallerySection from '../sections/GallerySection'
import ScrollReveal from '../components/ScrollReveal'
import CTASection from '../sections/CTASection'

export default function Gallery() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Our Work</div>
              <h1 className="page-title">Clinic <span className="text-gradient">Gallery</span></h1>
              <p className="page-subtitle">A visual tour of our state-of-the-art clinic, amazing team and the beautiful smile transformations we create.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <GallerySection />
      <CTASection />
    </>
  )
}
