import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import g1 from '../assets/images/gallery1.jpg'
import g2 from '../assets/images/gallery2.jpg'
import g3 from '../assets/images/gallery3.jpg'

const blogs = [
  {
    img: g1,
    category: 'Oral Health',
    title: '10 Daily Habits That Are Secretly Damaging Your Teeth',
    excerpt: 'From sipping coffee all day to forgetting to floss — discover the overlooked habits dentists wish everyone would stop.',
    author: 'Dr. Priya Sharma',
    initials: 'PS',
    date: 'June 20, 2025',
  },
  {
    img: g2,
    category: 'Cosmetic Dentistry',
    title: 'Dental Implants vs. Dentures: Which Is Right for You?',
    excerpt: 'A comprehensive comparison of modern tooth replacement options — costs, procedures, lifespans and aesthetics explained.',
    author: 'Dr. Vikram Singh',
    initials: 'VS',
    date: 'June 12, 2025',
  },
  {
    img: g3,
    category: 'Orthodontics',
    title: 'Clear Aligners vs. Traditional Braces: The 2025 Guide',
    excerpt: 'Which orthodontic treatment works best for adults? Our specialists break down everything you need to know before deciding.',
    author: 'Dr. Arjun Mehta',
    initials: 'AM',
    date: 'June 5, 2025',
  },
]

export default function BlogSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">Our Blog</div>
            <h2 className="section-title">Dental <span>Insights</span></h2>
            <p className="section-desc">
              Expert tips, treatment guides and oral health education from our team of dental professionals.
            </p>
          </ScrollReveal>
        </div>

        <div className="blog-grid">
          {blogs.map((b, i) => (
            <ScrollReveal key={b.title} delay={i * 100}>
              <div className="blog-card">
                <div className="blog-image-wrap">
                  <img src={b.img} alt={b.title} className="blog-image" loading="lazy" />
                </div>
                <div className="blog-content">
                  <span className="blog-category">{b.category}</span>
                  <h3 className="blog-title">{b.title}</h3>
                  <p className="blog-excerpt">{b.excerpt}</p>
                  <div className="blog-meta">
                    <div className="blog-author">
                      <div className="blog-author-avatar">{b.initials}</div>
                      <span className="blog-author-name">{b.author}</span>
                    </div>
                    <div className="blog-date">
                      <Calendar size={12} />
                      {b.date}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <ScrollReveal>
            <Link to="/blog" className="btn btn-outline">
              Read All Articles <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
