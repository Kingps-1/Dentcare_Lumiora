import { ZoomIn } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import g1 from '../assets/images/gallery1.jpg'
import g2 from '../assets/images/gallery2.jpg'
import g3 from '../assets/images/gallery3.jpg'
import g4 from '../assets/images/gallery4.jpg'
import g5 from '../assets/images/gallery5.jpg'
import m1 from '../assets/images/machinery1.jpg'
import m2 from '../assets/images/machinery2.jpg'
import m3 from '../assets/images/machinery3.jpg'
import reception from '../assets/images/reception.jpg'
import treatment from '../assets/images/treatment.jpg'
import consultation from '../assets/images/consultation.jpg'

const items = [
  { img: g1, label: 'Teeth Whitening' },
  { img: m1, label: '3D Digital Scanner' },
  { img: g2, label: 'Dental Implants' },
  { img: m2, label: 'CBCT 3D Imaging Suite' },
  { img: reception, label: 'Luxury Reception' },
  { img: g3, label: 'Orthodontics' },
  { img: treatment, label: 'Advanced Treatment Unit' },
  { img: m3, label: 'Clinical Microscope' },
  { img: g4, label: 'Pediatric Care' },
  { img: consultation, label: 'Consultation Room' },
  { img: g5, label: 'Smile Makeover' },
]

export default function GallerySection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Gallery</div>
            <h2 className="section-title">A Glimpse of <span>Lumiora</span></h2>
            <p className="section-desc">
              Tour our state-of-the-art clinic and see the transformations we create every day.
            </p>
          </ScrollReveal>
        </div>

        <div className="gallery-masonry">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="gallery-item">
                <img src={item.img} alt={item.label} loading="lazy" />
                <div className="gallery-overlay">
                  <ZoomIn size={20} style={{ marginRight: 8 }} />
                  {item.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
