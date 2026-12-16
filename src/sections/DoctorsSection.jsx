import { Link } from 'react-router-dom'
import { Star, Globe, MessageCircle, Share2, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import doc1 from '../assets/images/doctor1.jpg'
import doc2 from '../assets/images/doctor2.jpg'
import doc3 from '../assets/images/doctor3.jpg'
import doc4 from '../assets/images/doctor4.jpg'
import doc5 from '../assets/images/doctor5.jpg'
import doc6 from '../assets/images/doctor6.jpg'

const doctors = [
  { name: 'Dr. Priya Sharma', specialty: 'Prosthodontist', exp: '14 years experience', rating: 4.9, reviews: 320, img: doc1 },
  { name: 'Dr. Arjun Mehta', specialty: 'Orthodontist', exp: '12 years experience', rating: 4.8, reviews: 280, img: doc2 },
  { name: 'Dr. Rohan Kapoor', specialty: 'Oral Surgeon', exp: '16 years experience', rating: 4.9, reviews: 410, img: doc3 },
  { name: 'Dr. Ananya Patel', specialty: 'Pedodontist', exp: '10 years experience', rating: 4.8, reviews: 215, img: doc4 },
  { name: 'Dr. Vikram Singh', specialty: 'Endodontist', exp: '20 years experience', rating: 5.0, reviews: 540, img: doc5 },
  { name: 'Dr. Meera Nair', specialty: 'Cosmetic Dentist', exp: '11 years experience', rating: 4.9, reviews: 375, img: doc6 },
]

export default function DoctorsSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Meet Our Team</div>
            <h2 className="section-title">Expert <span>Dentists</span></h2>
            <p className="section-desc">
              Our board-certified specialists bring decades of combined expertise and international training to deliver world-class dental care.
            </p>
          </ScrollReveal>
        </div>

        <div className="doctors-grid">
          {doctors.map((doc, i) => (
            <ScrollReveal key={doc.name} delay={i * 80}>
              <div className="doctor-card">
                <div className="doctor-image-wrap">
                  <img src={doc.img} alt={doc.name} className="doctor-image" />
                  <div className="doctor-overlay">
                    {[Globe, MessageCircle, Share2].map((Icon, j) => (
                      <a key={j} href="#" className="doctor-social-btn">
                        <Icon size={14} />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="doctor-info">
                  <span className="doctor-specialty">{doc.specialty}</span>
                  <div className="doctor-name">{doc.name}</div>
                  <div className="doctor-exp">{doc.exp}</div>
                  <div className="doctor-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, k) => (
                        <Star key={k} size={12} fill={k < Math.floor(doc.rating) ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                    <span className="rating-text">{doc.rating} ({doc.reviews} reviews)</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <ScrollReveal>
            <Link to="/doctors" className="btn btn-outline">
              View All Doctors <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
