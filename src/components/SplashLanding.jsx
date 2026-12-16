import { useState, useEffect } from 'react'
import logoImg from '../assets/images/logo-transparent.png'

export default function SplashLanding({ onEnter }) {
  const [animate, setAnimate] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const animTimer = setTimeout(() => setAnimate(true), 100)
    
    // Auto enter after 2.5s
    const autoExitTimer = setTimeout(() => {
      setIsExiting(true)
    }, 2500)

    const enterTimer = setTimeout(() => {
      onEnter()
    }, 3100)

    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(animTimer)
      clearTimeout(autoExitTimer)
      clearTimeout(enterTimer)
      document.body.style.overflow = ''
    }
  }, [onEnter])

  return (
    <div className={`splash-screen ${isExiting ? 'exit' : ''}`}>
      {/* Cinematic Background Orbs */}
      <div className="splash-orb orb-1"></div>
      <div className="splash-orb orb-2"></div>
      
      <div className={`splash-container ${animate ? 'active' : ''}`}>
        {/* Big stylized logo image */}
        <div className="splash-logo-wrap">
          <img src={logoImg} alt="Lumiora Logo" className="splash-logo-img" />
          <div className="splash-logo-glow"></div>
        </div>

        {/* Tagline */}
        <p className="splash-tagline">
          Bright Smiles. Trusted Care.
        </p>
      </div>
    </div>
  )
}
