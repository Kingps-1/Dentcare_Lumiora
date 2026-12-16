import { useState, useEffect } from 'react'
import { Calendar, User, Phone, Mail, Clock, Stethoscope, MessageSquare, CheckCircle, Loader2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import AppointmentSummary from '../components/AppointmentSummary'

const doctors = ['Dr. Priya Sharma', 'Dr. Arjun Mehta', 'Dr. Rohan Kapoor', 'Dr. Ananya Patel', 'Dr. Vikram Singh', 'Dr. Meera Nair']
const services = ['Teeth Cleaning', 'Dental Implants', 'Root Canal', 'Braces', 'Teeth Whitening', 'Smile Makeover', 'Emergency Care', 'Pediatric Dentistry']

export default function Appointment() {
  const { user } = useAuth()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    doctor: '',
    service: '',
    date: '',
    time: 'To be assigned by doctor',
    message: ''
  })

  // Auto-fill form fields if user is logged in
  useEffect(() => {
    if (user) {
      setForm(f => ({
        ...f,
        name: f.name || user.user_metadata?.full_name || '',
        email: f.email || user.email || '',
        phone: f.phone || user.user_metadata?.phone || ''
      }))
    }
  }, [user])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.service,
        doctor: form.doctor || 'Any available doctor',
        date: form.date,
        time: 'To be assigned by doctor',
        message: form.message || '',
        status: 'Pending',
        created_at: new Date().toISOString()
      }

      if (user?.id) {
        payload.user_id = user.id
      }

      const { data, error } = await supabase
        .from('appointments')
        .insert([payload])

      if (error) {
        console.warn('Supabase insertion note:', error.message)
      } else {
        console.log('Appointment saved to Supabase successfully:', data)
      }
    } catch (err) {
      console.error('Supabase error:', err)
    } finally {
      setLoading(false)
      setSubmitted(true)
    }
  }

  if (submitted) {
    return <AppointmentSummary booking={form} onReset={() => setSubmitted(false)} />
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <ScrollReveal>
              <div className="section-badge" style={{ margin: '0 auto 20px' }}>Easy Booking</div>
              <h1 className="page-title">Book an <span className="text-gradient">Appointment</span></h1>
              <p className="page-subtitle">Select your preferred date and service. Our clinic team will assign and confirm your exact time slot within 2 hours.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-sm">
          <ScrollReveal>
            <div className="appointment-form">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, marginBottom: 8, color: 'var(--text)' }}>
                Schedule Your Visit
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '0.9rem' }}>
                All fields marked with * are required. Your exact appointment time will be assigned by your doctor.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input name="name" type="text" className="form-input" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input name="phone" type="tel" className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Service *</label>
                    <select name="service" className="form-select" value={form.service} onChange={handleChange} required>
                      <option value="">Choose a service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Doctor</label>
                    <select name="doctor" className="form-select" value={form.doctor} onChange={handleChange}>
                      <option value="">Any available doctor</option>
                      {doctors.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Date *</label>
                    <input name="date" type="date" className="form-input" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={handleChange} required />
                  </div>
                  <div className="form-group full">
                    <label className="form-label">Message / Dental Concern</label>
                    <textarea name="message" className="form-textarea" placeholder="Tell us about your dental concern or any specific preferences..." value={form.message} onChange={handleChange} rows={4} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 28, padding: '16px 32px' }} disabled={loading}>
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Loader2 size={18} className="spin" /> Confirming Booking...
                    </span>
                  ) : (
                    'Confirm & Get Summary Receipt'
                  )}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
