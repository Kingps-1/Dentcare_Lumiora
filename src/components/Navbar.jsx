import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, Moon, Sun, Menu, X, Phone, User, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react'
import logoImg from '../assets/images/logo-transparent.png'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  const [hoverStyle, setHoverStyle] = useState({ opacity: 0, width: 0, transform: 'translateX(0px)' })
  const navRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    localStorage.setItem('lumiora-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const saved = localStorage.getItem('lumiora-theme')
    if (saved === 'dark') setDark(true)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setUserMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close user menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    const updateActivePill = () => {
      if (navRef.current) {
        const activeLink = navRef.current.querySelector('.nav-link.active')
        if (activeLink) {
          const linkRect = activeLink.getBoundingClientRect()
          const containerRect = navRef.current.getBoundingClientRect()
          setHoverStyle({
            opacity: 1,
            width: linkRect.width,
            transform: `translateX(${linkRect.left - containerRect.left}px)`
          })
        } else {
          setHoverStyle(prev => ({ ...prev, opacity: 0 }))
        }
      }
    }
    const timer = setTimeout(updateActivePill, 100)
    window.addEventListener('resize', updateActivePill)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', updateActivePill)
    }
  }, [location.pathname])

  const handleMouseEnter = (e) => {
    const link = e.currentTarget
    const linkRect = link.getBoundingClientRect()
    const containerRect = navRef.current.getBoundingClientRect()
    setHoverStyle({
      opacity: 1,
      width: linkRect.width,
      transform: `translateX(${linkRect.left - containerRect.left}px)`
    })
  }

  const handleMouseLeave = () => {
    if (navRef.current) {
      const activeLink = navRef.current.querySelector('.nav-link.active')
      if (activeLink) {
        const linkRect = activeLink.getBoundingClientRect()
        const containerRect = navRef.current.getBoundingClientRect()
        setHoverStyle({
          opacity: 1,
          width: linkRect.width,
          transform: `translateX(${linkRect.left - containerRect.left}px)`
        })
      } else {
        setHoverStyle(prev => ({ ...prev, opacity: 0 }))
      }
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  // Get display name from user metadata
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Account'
  const initials = displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="navbar-logo">
          <img src={logoImg} alt="Lumiora" className="navbar-logo-img" />
        </Link>

        <div className="navbar-links-wrapper" ref={navRef} onMouseLeave={handleMouseLeave}>
          <div className="navbar-links-pill" style={hoverStyle}></div>
          <div className="navbar-links">
            {navLinks.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                onMouseEnter={handleMouseEnter}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="navbar-actions">
          <button
            className="navbar-icon-btn desktop-only"
            aria-label="Toggle dark mode"
            onClick={() => setDark(d => !d)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            /* Logged-in user avatar + dropdown */
            <div ref={userMenuRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setUserMenuOpen(o => !o)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--gradient-primary)', border: 'none', cursor: 'pointer',
                  borderRadius: 'var(--radius-full)', padding: '6px 14px 6px 6px',
                  color: '#fff', fontSize: '0.85rem', fontWeight: 600,
                  fontFamily: 'var(--font-heading)', transition: 'opacity 0.2s',
                  marginLeft: 4
                }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700
                }}>
                  {initials}
                </div>
                <span className="desktop-only">{displayName.split(' ')[0]}</span>
                <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: userMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} className="desktop-only" />
              </button>

              {userMenuOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 10px)', right: 0,
                  background: 'var(--card-bg)', border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)',
                  minWidth: 200, zIndex: 200, overflow: 'hidden',
                  animation: 'fadeInDown 0.18s ease'
                }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', fontFamily: 'var(--font-heading)' }}>{displayName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{user.email}</div>
                  </div>
                  <div style={{ padding: '6px 0' }}>
                    <Link
                      to="/dashboard"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 16px', color: 'var(--text)',
                        textDecoration: 'none', fontSize: '0.875rem',
                        transition: 'background 0.15s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LayoutDashboard size={15} style={{ color: 'var(--primary)' }} />
                      My Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 16px', color: '#ef4444',
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '0.875rem', width: '100%', textAlign: 'left',
                        transition: 'background 0.15s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.07)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LogOut size={15} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Logged-out: Sign In + Book Now */
            <>
              <Link to="/login" className="btn btn-secondary btn-sm desktop-only" style={{ marginLeft: 4 }}>
                Sign In
              </Link>
              <Link to="/appointment" className="btn btn-primary btn-sm" style={{ marginLeft: 4 }}>
                <Phone size={15} />
                Book Now
              </Link>
            </>
          )}

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(m => !m)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} onClick={e => { if (e.target === e.currentTarget) setMenuOpen(false) }}>
        <div className="mobile-menu-panel">
          {navLinks.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className={location.pathname === path ? 'active' : ''}
            >
              {label}
            </Link>
          ))}

          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-secondary" style={{ marginTop: 16, justifyContent: 'center' }}>
                <LayoutDashboard size={15} /> My Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                className="btn"
                style={{ marginTop: 8, justifyContent: 'center', width: '100%', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}
              >
                <LogOut size={15} /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ marginTop: 16, justifyContent: 'center' }}>
                Sign In
              </Link>
              <Link to="/appointment" className="btn btn-primary" style={{ marginTop: 8, justifyContent: 'center' }}>
                Book Appointment
              </Link>
            </>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16, padding: '0 16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Dark Mode</span>
            <button
              className="navbar-icon-btn"
              onClick={() => setDark(d => !d)}
              style={{ marginLeft: 'auto' }}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
