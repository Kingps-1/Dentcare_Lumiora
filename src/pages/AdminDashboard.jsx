import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Calendar, DollarSign, TrendingUp, Home, Settings, LogOut, BarChart3, FileText, Bell } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([
    { patient: 'Aisha Kapoor', service: 'Teeth Whitening', doctor: 'Dr. Sharma', date: 'Jul 8, 2025', amount: '₹4,500', status: 'confirmed' },
    { patient: 'Rajesh Patel', service: 'Root Canal', doctor: 'Dr. Singh', date: 'Jul 8, 2025', amount: '₹6,000', status: 'in-progress' },
    { patient: 'Sunita Menon', service: 'Pediatric Care', doctor: 'Dr. Patel', date: 'Jul 7, 2025', amount: '₹1,200', status: 'completed' },
    { patient: 'Karan Verma', service: 'Braces', doctor: 'Dr. Mehta', date: 'Jul 7, 2025', amount: '₹35,000', status: 'pending' },
  ])

  useEffect(() => {
    async function fetchSupabaseBookings() {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10)

        if (!error && data && data.length > 0) {
          const mapped = data.map(item => ({
            patient: item.name,
            service: item.service,
            doctor: item.doctor || 'Any Doctor',
            date: item.date || item.created_at?.split('T')[0],
            amount: '₹2,500',
            status: item.status?.toLowerCase() || 'pending'
          }))
          setBookings(mapped)
        }
      } catch (err) {
        // silent fallback to default view
      }
    }

    fetchSupabaseBookings()
  }, [])
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="dashboard-sidebar-logo">
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(135deg, #0EA5E9, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Lumiora Admin</span>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-nav-item active"><Home size={18} /> Overview</div>
          <div className="sidebar-nav-item"><Calendar size={18} /> Appointments</div>
          <div className="sidebar-nav-item"><Users size={18} /> Patients</div>
          <div className="sidebar-nav-item"><BarChart3 size={18} /> Analytics</div>
          <div className="sidebar-nav-item"><FileText size={18} /> Reports</div>
          <div className="sidebar-nav-item"><Bell size={18} /> Notifications</div>
          <div className="sidebar-nav-item"><Settings size={18} /> Settings</div>
        </nav>
        <div style={{ marginTop: 'auto' }}>
          <Link to="/" className="sidebar-nav-item" style={{ display: 'flex', color: 'var(--text-muted)' }}>
            <LogOut size={18} /> Sign Out
          </Link>
        </div>
      </aside>

      <main className="dashboard-main">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Tuesday, July 8, 2025 — Lumiora Dental HQ</p>
        </div>

        <div className="dashboard-cards"> 
          {[
            { label: 'Total Patients', value: '15,240', icon: <Users size={22} />, color: '#0EA5E9', change: '+12%' },
            { label: 'Today\'s Appointments', value: '38', icon: <Calendar size={22} />, color: '#14B8A6', change: '+5%' },
            { label: 'Monthly Revenue', value: '₹8.4L', icon: <DollarSign size={22} />, color: '#2563EB', change: '+18%' },
            { label: 'Growth Rate', value: '94%', icon: <TrendingUp size={22} />, color: '#F59E0B', change: '+3%' },
          ].map((c) => (
            <div key={c.label} className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: `${c.color}15` }}>
                <span style={{ color: c.color }}>{c.icon}</span>
              </div>
              <div className="dashboard-card-value">{c.value}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="dashboard-card-label">{c.label}</div>
                <span style={{ fontSize: '0.75rem', color: '#22C55E', fontWeight: 600 }}>{c.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Bookings */}
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text)' }}>Recent Bookings</h3>
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  {['Patient', 'Service', 'Doctor', 'Date', 'Amount', 'Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '14px 12px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)' }}>{b.patient}</td>
                    <td style={{ padding: '14px 12px', fontSize: '0.87rem', color: 'var(--text-muted)' }}>{b.service}</td>
                    <td style={{ padding: '14px 12px', fontSize: '0.87rem', color: 'var(--text-muted)' }}>{b.doctor}</td>
                    <td style={{ padding: '14px 12px', fontSize: '0.87rem', color: 'var(--text-muted)' }}>{b.date}</td>
                    <td style={{ padding: '14px 12px', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)' }}>{b.amount}</td>
                    <td style={{ padding: '14px 12px' }}>
                      <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, background: b.status === 'confirmed' ? 'rgba(20,184,166,0.1)' : b.status === 'in-progress' ? 'rgba(14,165,233,0.1)' : b.status === 'completed' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)', color: b.status === 'confirmed' ? '#14B8A6' : b.status === 'in-progress' ? 'var(--primary)' : b.status === 'completed' ? '#22C55E' : '#F59E0B' }}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
