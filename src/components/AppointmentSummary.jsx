import { Link } from 'react-router-dom'
import { CheckCircle, Calendar, Clock, User, Phone, Mail, Stethoscope, FileText, Printer, ArrowRight, ShieldCheck } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function AppointmentSummary({ booking, onReset }) {
  const bookingRef = booking.ref || `LUM-${Math.floor(10000 + Math.random() * 90000)}`

  return (
    <div className="summary-wrapper">
      <ScrollReveal>
        <div className="summary-card">
          {/* Top Status Bar */}
          <div className="summary-header">
            <div className="summary-badge-group">
              <div className="summary-icon-pulse">
                <CheckCircle size={32} />
              </div>
              <div>
                <div className="summary-status-tag">
                  <span className="status-dot"></span> Confirmed & Saved to Database
                </div>
                <h2 className="summary-title">Appointment Summary</h2>
              </div>
            </div>
            <div className="summary-ref-box">
              <span className="summary-ref-label">Booking Reference</span>
              <span className="summary-ref-code">{bookingRef}</span>
            </div>
          </div>

          <hr className="summary-divider" />

          {/* Details Grid */}
          <div className="summary-grid">
            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <User size={15} /> Patient Name
              </span>
              <span className="summary-detail-value main">{booking.name}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <Stethoscope size={15} /> Treatment / Service
              </span>
              <span className="summary-detail-value highlight">{booking.service}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <Calendar size={15} /> Appointment Date
              </span>
              <span className="summary-detail-value">{booking.date}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <Clock size={15} /> Time Slot
              </span>
              <span className="summary-detail-value">{booking.time && booking.time !== 'To be assigned by doctor' ? booking.time : 'Assigned by Doctor'}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <User size={15} /> Assigned Doctor
              </span>
              <span className="summary-detail-value">{booking.doctor || 'Any Available Doctor'}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <Phone size={15} /> Phone Number
              </span>
              <span className="summary-detail-value">{booking.phone}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <Mail size={15} /> Email Address
              </span>
              <span className="summary-detail-value">{booking.email}</span>
            </div>

            <div className="summary-detail-item">
              <span className="summary-detail-label">
                <ShieldCheck size={15} /> Status
              </span>
              <span className="summary-status-badge">Pending Clinic Confirmation</span>
            </div>

            {booking.message && (
              <div className="summary-detail-item full-width">
                <span className="summary-detail-label">
                  <FileText size={15} /> Patient Notes / Concerns
                </span>
                <span className="summary-detail-value note">{booking.message}</span>
              </div>
            )}
          </div>

          {/* Footer Info Box */}
          <div className="summary-info-banner">
            <p>
              💡 A confirmation email and SMS with your doctor-assigned exact time slot will be sent to <strong>{booking.email}</strong> within 2 hours.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="summary-actions">
            <button onClick={() => window.print()} className="btn btn-outline btn-md">
              <Printer size={16} /> Print / Save PDF
            </button>
            
            <Link to="/dashboard" className="btn btn-secondary btn-md">
              <User size={16} /> Patient Portal
            </Link>

            <button onClick={onReset} className="btn btn-primary btn-md">
              <Calendar size={16} /> Book Another Appointment
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
