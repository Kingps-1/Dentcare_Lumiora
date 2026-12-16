import ScrollReveal from '../components/ScrollReveal'
import { Wifi, Coffee, Accessibility, ParkingSquare, Shield, HeartPulse } from 'lucide-react'
import receptionImg from '../assets/images/reception.jpg'
import treatmentImg from '../assets/images/treatment.jpg'
import consultImg from '../assets/images/consultation.jpg'

const amenities = [
  { icon: <Wifi size={18} />, title: 'Free Wi-Fi', desc: 'High-speed internet throughout the clinic' },
  { icon: <Coffee size={18} />, title: 'Café Lounge', desc: 'Complimentary beverages while you wait' },
  { icon: <Accessibility size={18} />, title: 'Accessible', desc: 'Fully wheelchair and stroller accessible' },
  { icon: <ParkingSquare size={18} />, title: 'Free Parking', desc: '50+ vehicle parking spaces available' },
]

export default function ClinicTour() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Clinic Tour</div>
            <h2 className="section-title">A Space Built <span>For You</span></h2>
            <p className="section-desc">
              Our clinic is designed to be a sanctuary of calm — from the moment you walk in to the moment you leave.
            </p>
          </ScrollReveal>
        </div>

        <div className="clinic-grid">
          <ScrollReveal direction="left">
            <div className="clinic-images">
              <div className="clinic-img-item">
                <img src={receptionImg} alt="Luxury Reception" />
              </div>
              <div className="clinic-img-item">
                <img src={treatmentImg} alt="Treatment Room" />
              </div>
              <div className="clinic-img-item">
                <img src={consultImg} alt="Consultation Room" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="clinic-info">
              <div className="section-badge" style={{ width: 'fit-content' }}>Premium Facilities</div>
              <h3 className="section-title" style={{ textAlign: 'left', fontSize: '2rem', marginBottom: 16 }}>
                World-Class <span>Infrastructure</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: 0 }}>
                Every corner of Lumiora is designed with patient comfort in mind — from the marble flooring and natural lighting to our state-of-the-art CBCT imaging suite.
              </p>

              <div className="clinic-info-list">
                {amenities.map((a) => (
                  <div key={a.title} className="clinic-info-item">
                    <div className="clinic-info-icon">{a.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: 2 }}>{a.title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{a.desc}</div>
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
