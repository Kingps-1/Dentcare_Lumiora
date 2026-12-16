import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { supabase } from '../lib/supabase'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  
  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('contacts')
        .insert([
          {
            name: form.name,
            email: form.email,
            phone: form.phone || '',
            subject: form.subject,
            message: form.message,
            created_at: new Date().toISOString()
          }
        ])

      if (error) {
        console.warn('Supabase contact note:', error.message)
      } else {
        console.log('Contact message saved to Supabase:', data)
      }
    } catch (err) {
      console.error('Supabase contact error:', err)
    } finally {
      setLoading(false)
      setSent(true)
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Get In Touch</div>
              <h1 className="page-title">Contact <span className="text-gradient">Us</span></h1>
              <p className="page-subtitle">We're here to answer any questions you have. Reach out and we'll get back to you within 24 hours.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2rem', marginBottom: 24 }}>
                  Let's <span>Talk</span>
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 40 }}>
                  Whether you want to book an appointment, ask about a treatment or simply want to say hello — we love hearing from you.
                </p>
                {[
                  { icon: <MapPin size={20} />, label: 'Visit Us', value: '123 Lumiora Plaza, Health Street, Mumbai 400001' },
                  { icon: <Phone size={20} />, label: 'Call Us', value: '+91 98765 43210' },
                  { icon: <Mail size={20} />, label: 'Email Us', value: 'hello@lumiora.in' },
                  { icon: <Clock size={20} />, label: 'Working Hours', value: 'Mon–Sat: 9AM–8PM | Sun: 10AM–4PM' },
                ].map(item => (
                  <div key={item.label} className="clinic-info-item" style={{ marginBottom: 24 }}>
                    <div className="clinic-info-icon">{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{item.label}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--text)' }}>{item.value}</div>
                    </div>
                  </div>
                ))}

                {/* Map placeholder */}
                <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: 220, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, opacity: 0.8 }}>
                  <MapPin size={32} style={{ marginRight: 12 }} />
                  Lumiora Dental, Mumbai
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal direction="right">
              {sent ? (
                <div className="appointment-form" style={{ textAlign: 'center', padding: 60 }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white' }}>
                    <CheckCircle size={32} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: 12, color: 'var(--text)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>We'll get back to you within 24 hours.</p>
                  <button className="btn btn-outline" onClick={() => setSent(false)}>Send Another Message</button>
                </div>
              ) : (
                <div className="appointment-form">
                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input name="name" type="text" className="form-input" placeholder="Your name" value={form.name} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input name="phone" type="tel" className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Subject *</label>
                        <input name="subject" type="text" className="form-input" placeholder="What's this about?" value={form.subject} onChange={handleChange} required />
                      </div>
                      <div className="form-group full">
                        <label className="form-label">Your Message *</label>
                        <textarea name="message" className="form-textarea" placeholder="Write your message here..." value={form.message} onChange={handleChange} required style={{ minHeight: 150 }} />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 24 }}>
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
