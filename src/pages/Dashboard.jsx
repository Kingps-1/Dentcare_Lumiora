import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Calendar, FileText, Activity, Bell, Home, Settings, LogOut, CheckCircle, Clock, Plus, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import logoImg from '../assets/images/logo-transparent.png'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Patient'
  const firstName = displayName.split(' ')[0]
  const initials = displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const getGreeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  // Fetch real patient appointments from Supabase
  useEffect(() => {
    async function fetchUserAppointments() {
      if (!user) return
      setLoading(true)

      try {
        // Query by user_id or email
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .or(`email.eq.${user.email}${user?.id ? `,user_id.eq.${user.id}` : ''}`)
          .order('created_at', { ascending: false })

        if (error) {
          console.warn('Could not fetch Supabase appointments:', error.message)
        } else if (data) {
          setAppointments(data)
        }
      } catch (err) {
        console.error('Error fetching appointments:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchUserAppointments()
  }, [user])

  const upcomingCount = appointments.filter(a => (a.status || '').toLowerCase() !== 'completed' && (a.status || '').toLowerCase() !== 'cancelled').length
  const completedCount = appointments.filter(a => (a.status || '').toLowerCase() === 'completed').length

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-sidebar-logo">
          <img src={logoImg} alt="Lumiora" style={{ height: 48, width: 'auto' }} />
        </div>

        {/* User info */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
          margin: '0 0 8px 0', background: 'rgba(14,165,233,0.08)',
          borderRadius: 'var(--radius-md)'
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0
          }}>
            {initials}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)', fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {displayName}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.email}
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-nav-item active"><Home size={18} /> Dashboard</div>
          <div className="sidebar-nav-item"><Calendar size={18} /> Appointments</div>
          <div className="sidebar-nav-item"><FileText size={18} /> Medical Records</div>
          <div className="sidebar-nav-item"><Activity size={18} /> Treatments</div>
          <div className="sidebar-nav-item"><Bell size={18} /> Notifications</div>
          <div className="sidebar-nav-item"><Settings size={18} /> Settings</div>
        </nav>
        <div style={{ marginTop: 'auto' }}>
          <button
            onClick={handleSignOut}
            className="sidebar-nav-item"
            style={{ display: 'flex', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dashboard-main">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
            {getGreeting()}, {firstName}! 👋
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Here's an overview of your dental health journey.</p>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-cards">
          {[
            { label: 'Total Visits', value: appointments.length.toString(), icon: <Calendar size={22} />, color: '#0EA5E9' },
            { label: 'Upcoming', value: upcomingCount.toString(), icon: <Clock size={22} />, color: '#14B8A6' },
            { label: 'Completed', value: completedCount.toString(), icon: <CheckCircle size={22} />, color: '#2563EB' },
            { label: 'Notifications', value: '1', icon: <Bell size={22} />, color: '#F59E0B' },
          ].map((c) => (
            <div key={c.label} className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: `${c.color}15` }}>
                <span style={{ color: c.color }}>{c.icon}</span>
              </div>
              <div className="dashboard-card-value">{c.value}</div>
              <div className="dashboard-card-label">{c.label}</div>
            </div>
          ))}
        </div>

        {/* Real User Appointments List */}
        <div className="card" style={{ padding: 28, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text)' }}>My Appointment History</h3>
            <Link to="/appointment" className="btn btn-primary btn-sm">+ Book New</Link>
          </div>

          {loading ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0', gap: 12, color: 'var(--text-muted)' }}>
              <Loader2 size={24} className="spin" /> Loading your appointments...
            </div>
          ) : appointments.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px 16px', background: 'var(--bg)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-light)' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(14,165,233,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: 'var(--primary)' }}>
                <Calendar size={24} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: 6 }}>No Appointments Booked Yet</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 16 }}>
                You haven't scheduled any dental appointments yet. Book your first visit now!
              </p>
              <Link to="/appointment" className="btn btn-primary btn-sm">
                <Plus size={16} /> Book Appointment
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {appointments.map((a, i) => {
                const statusLower = (a.status || 'pending').toLowerCase()
                const badgeColor = statusLower === 'confirmed' ? '#14B8A6' : statusLower === 'completed' ? '#2563EB' : '#F59E0B'
                const badgeBg = statusLower === 'confirmed' ? 'rgba(20,184,166,0.1)' : statusLower === 'completed' ? 'rgba(37,99,235,0.1)' : 'rgba(245,158,11,0.1)'

                return (
                  <div key={a.id || i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--bg)', border: '1px solid var(--border-light)', flexWrap: 'wrap' }}>
                    <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.85rem', fontWeight: 700, flexShrink: 0 }}>
                      {(a.doctor || 'Dr. Lumiora').split(' ').slice(-1)[0][0]}
                    </div>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>
                        {a.service || 'Dental Consultation'}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        👨‍⚕️ {a.doctor || 'Any Available Doctor'}
                      </div>
                      {a.name && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 2 }}>
                          Patient: {a.name} ({a.phone})
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'right', minWidth: 120 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)' }}>
                        📅 {a.date}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 2 }}>
                        ⏰ {a.time || 'Assigned by Doctor'}
                      </div>
                    </div>
                    <span style={{
                      padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700,
                      background: badgeBg, color: badgeColor, textTransform: 'capitalize', flexShrink: 0
                    }}>
                      {a.status || 'Pending'}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/appointment" className="btn btn-primary btn-sm"><Calendar size={15} /> Book Appointment</Link>
            <button className="btn btn-secondary btn-sm"><FileText size={15} /> View Records</button>
            <button className="btn btn-secondary btn-sm"><Activity size={15} /> Treatment History</button>
          </div>
        </div>
      </main>
    </div>
  )
}
