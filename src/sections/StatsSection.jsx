import { useEffect, useRef, useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const stats = [
  { number: 15000, suffix: '+', label: 'Happy Patients' },
  { number: 18, suffix: '+', label: 'Years of Excellence' },
  { number: 50, suffix: '+', label: 'Expert Dentists' },
  { number: 99, suffix: '%', label: 'Success Rate' },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const steps = 60
        const increment = target / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 48 }}>
          <ScrollReveal>
            <div className="section-badge" style={{ background: 'rgba(14,165,233,0.15)', borderColor: 'rgba(14,165,233,0.3)', color: '#38BDF8' }}>
              Our Numbers
            </div>
            <h2 className="section-title" style={{ color: 'white' }}>
              Trusted by <span>Thousands</span>
            </h2>
          </ScrollReveal>
        </div>
        <div className="stats-grid">
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 100}>
              <div className="stat-item">
                <div className="stat-number">
                  <Counter target={s.number} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
