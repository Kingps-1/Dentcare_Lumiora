import { useState } from 'react'
import { Plus } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const faqs = [
  { q: 'How often should I visit the dentist?', a: 'We recommend visiting every 6 months for routine check-ups and professional cleaning. Patients with specific conditions may need more frequent visits as advised by their dentist.' },
  { q: 'Is teeth whitening safe?', a: 'Yes, professional teeth whitening at Lumiora is completely safe. We use ADA-approved whitening agents applied under controlled conditions by our specialists to protect your enamel and gums.' },
  { q: 'What should I expect during my first visit?', a: 'Your first visit includes a comprehensive oral exam, digital X-rays, a professional cleaning and a personalized treatment discussion. It typically takes 60–90 minutes.' },
  { q: 'Do you offer payment plans?', a: 'Yes! We offer flexible EMI options and work with major health insurance providers. Our patient care team will help you understand your benefits and payment options before treatment begins.' },
  { q: 'How long do dental implants last?', a: 'With proper care, dental implants can last a lifetime. The titanium post is permanent, while the crown on top may need replacement after 10–15 years depending on wear.' },
  { q: 'Are your procedures painful?', a: 'We prioritize your comfort. We use local anesthesia, sedation options and advanced techniques to ensure pain-free or minimal-discomfort procedures. Most patients are pleasantly surprised by how comfortable it is.' },
  { q: 'Do you treat children?', a: 'Absolutely! Our dedicated pediatric dental wing provides child-friendly, anxiety-free dental care for children from infancy through their teenage years.' },
  { q: 'How do I book an emergency appointment?', a: 'For dental emergencies, call our 24/7 emergency hotline at +91 98765 43210. We reserve emergency slots every day and typically see patients within 1–2 hours of calling.' },
]

export default function FAQSection() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal>
            <div className="section-badge">FAQ</div>
            <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
            <p className="section-desc">
              Everything you need to know before your visit. Can't find your answer? Contact us directly.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <div className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  <span className="faq-question-text">{faq.q}</span>
                  <div className="faq-icon"><Plus size={16} /></div>
                </div>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
