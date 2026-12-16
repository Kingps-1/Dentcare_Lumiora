import { useState } from 'react'
import SplashLanding from '../components/SplashLanding'
import Hero from '../sections/Hero'
import TrustedBy from '../sections/TrustedBy'
import ServicesSection from '../sections/ServicesSection'
import WhyChooseUs from '../sections/WhyChooseUs'
import DoctorsSection from '../sections/DoctorsSection'
import ClinicTour from '../sections/ClinicTour'
import StatsSection from '../sections/StatsSection'
import ProcessSection from '../sections/ProcessSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import GallerySection from '../sections/GallerySection'
import BlogSection from '../sections/BlogSection'
import FAQSection from '../sections/FAQSection'
import CTASection from '../sections/CTASection'

export default function Home() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      const isReload = window.performance && 
        (window.performance.navigation?.type === 1 || 
         window.performance.getEntriesByType('navigation')[0]?.type === 'reload');
      if (isReload) {
        return true;
      }
    } catch (e) {
      // silent fallback
    }
    return !sessionStorage.getItem('lumiora-splash-shown')
  })

  const handleEnter = () => {
    sessionStorage.setItem('lumiora-splash-shown', 'true')
    setShowSplash(false)
  }

  return (
    <>
      {showSplash && <SplashLanding onEnter={handleEnter} />}
      <div className={`main-content-wrapper ${!showSplash ? 'splash-dismissed' : ''}`}>
        <Hero />
        <TrustedBy />
        <ServicesSection />
        <WhyChooseUs />
        <DoctorsSection />
        <ClinicTour />
        <StatsSection />
        <ProcessSection />
        <TestimonialsSection />
        <GallerySection />
        <BlogSection />
        <FAQSection />
        <CTASection />
      </div>
    </>
  )
}
