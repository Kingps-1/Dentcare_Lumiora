import ScrollReveal from '../components/ScrollReveal'
import { ClipboardList, Stethoscope, Wrench, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    icon: <ClipboardList size={24} />,
    number: '01',
    title: 'Book Appointment',
    desc: 'Schedule online or call us. Choose your preferred doctor, date and time slot.',
  },
  {
    icon: <Stethoscope size={24} />,
    number: '02',
    title: 'Initial Consultation',
    desc: 'Our specialist reviews your dental history, performs an exam and digital X-rays.',
  },
  {
    icon: <Wrench size={24} />,
    number: '03',
    title: 'Treatment Plan',
    desc: 'Receive a personalized treatment plan with transparent pricing and timelines.',
  },
  {
    icon: <CheckCircle2 size={24} />,
    number: '04',
    title: 'Achieve Your Smile',
    desc: 'Experience comfortable treatment and leave with a healthy, beautiful smile.',
  },
]

export default function ProcessSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">How It Works</div>
            <h2 className="section-title">Your Treatment <span>Journey</span></h2>
            <p className="section-desc">
              From your first appointment to your final smile, we guide you through every step with care and clarity.
            </p>
          </ScrollReveal>
        </div>

        <div className="process-steps">
          {steps.map((s, i) => (
            <ScrollReveal key={s.number} delay={i * 100}>
              <div className="process-step">
                <div className="step-number">{s.number}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
