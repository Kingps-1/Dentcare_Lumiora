import { Star } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const testimonials = [
  {
    text: "Lumiora completely transformed my smile! Dr. Sharma's expertise and the team's warmth made me feel at ease throughout. The results are beyond what I imagined.",
    name: 'Aisha Kapoor',
    role: 'Marketing Executive',
    rating: 5,
    initials: 'AK',
  },
  {
    text: "After years of dental anxiety, Lumiora changed everything. The pain-free root canal was a revelation. The clinic is spotless, modern and the staff are incredibly kind.",
    name: 'Rajesh Patel',
    role: 'Software Engineer',
    rating: 5,
    initials: 'RP',
  },
  {
    text: "My kids love coming here! The pediatric wing is amazing — colorful, fun and the doctors are so patient. Best dental clinic in the city without a doubt.",
    name: 'Sunita Menon',
    role: 'School Teacher',
    rating: 5,
    initials: 'SM',
  },
  {
    text: "Got my braces here and the orthodontic treatment was flawless. Dr. Mehta is incredibly skilled and kept me informed at every stage. Highly recommend!",
    name: 'Karan Verma',
    role: 'Architect',
    rating: 5,
    initials: 'KV',
  },
  {
    text: "The smile makeover I received was life-changing. I feel so confident now. The veneers look absolutely natural. Lumiora truly lives up to its premium reputation.",
    name: 'Deepa Nair',
    role: 'Entrepreneur',
    rating: 5,
    initials: 'DN',
  },
  {
    text: "Emergency treatment at midnight — they were available! The staff was calm, efficient and compassionate. This clinic goes above and beyond every single time.",
    name: 'Mohit Sharma',
    role: 'Business Analyst',
    rating: 5,
    initials: 'MS',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Testimonials</div>
            <h2 className="section-title">What Our <span>Patients Say</span></h2>
            <p className="section-desc">
              Real stories from real people whose lives have been brightened by the Lumiora experience.
            </p>
          </ScrollReveal>
        </div>

        <div className="testimonials-slider">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 80}>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(t.rating)].map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
