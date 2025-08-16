"use client";
import { useState, useEffect } from "react"
import { motion } from "framer-motion";
import { HeroSection } from "@/app/pages/hero-section"
import BgAll from "@/components/backgrounds/bg-all";
import { ThemeProvider } from "next-themes";
// import { FeaturesSection } from "@/components/landing/features-section"
// import { TestimonialsSection } from "@/components/landing/testimonials-section"
// import { PricingPreview } from "@/components/landing/pricing-preview"
import * as React from 'react'
// import { CTASection } from "@/components/landing/cta-section"
// import { Footer } from "@/components/landing/footer"
// import Iridescence from '@/components/Backgrounds/Iridescence/Iridescence';
// import { LandingHeader } from "@/components/landing/landing-header";


export default function LandingPage() {
  const [activeSection, setActiveSection] = useState(0)
  const [angle, setAngle] = useState(0)
  const sections = ['hero', 'features', 'testimonials', 'pricing', 'cta', 'footer']

  const numberCategories = [
    { number: "01", label: "", description: "" },
    { number: "02", label: "", description: "" },
    { number: "03", label: "", description: "" },
    { number: "04", label: "", description: "" },
    { number: "05", label: "", description: "" },
    // { number: "06", label: "", description: "" },
  ]

  useEffect(() => {
    const observerOptions = {
      threshold: 0.6,
      rootMargin: '0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionIndex = parseInt(entry.target.getAttribute('data-section') || '0')
          setActiveSection(sectionIndex)
          // Update angle based on active section
          const newAngle = (360 / numberCategories.length) * sectionIndex
          setAngle(newAngle)
        }
      })
    }, observerOptions)

    const sectionElements = document.querySelectorAll('[data-section]')
    sectionElements.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (index: number) => {
    const section = document.querySelector(`[data-section="${index}"]`)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <ThemeProvider attribute="class">


      <div className="relative min-h-screen bg-black overflow-hidden">
        {/* <LandingHeader /> */}

        <div className="absolute inset-0 z-0 pointer-events-none">
        </div>
        {/* Scroll Container */}
        <div className="h-screen overflow-y-scroll scroll-snap-type-y scroll-snap-mandatory relative z-10 scrollbar-hide">
          {/* Hero Section */}
          <div
            data-section="0"
            className="min-h-screen scroll-snap-align-start relative flex items-center justify-center bg-transparent"
          >
            {/* <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-white/10 backdrop-blur-sm"></div> */}
            <div className="relative z-10 w-full">
              <HeroSection />
            </div>
          </div>

          {/* Features Section */}
          <div
            data-section="1"
            className="min-h-screen scroll-snap-align-start relative flex items-center justify-center bg-transparent"
          >
            {/* <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-white/10 backdrop-blur-sm"></div> */}
            <div className="relative z-10 w-full">
              {/* <FeaturesSection /> */}
            </div>
          </div>

          {/* Testimonials Section */}
          <div
            data-section="2"
            className="min-h-screen scroll-snap-align-start relative flex items-center justify-center"

          >
            {/* <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-white/10 backdrop-blur-sm"></div> */}
            <div className="relative z-10 w-full">
              {/* <TestimonialsSection /> */}
            </div>
          </div>

          {/* Pricing Section */}
          <div
            data-section="3"
            className="min-h-screen scroll-snap-align-start relative flex items-center justify-center"

          >
            {/* <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-white/10 backdrop-blur-sm"></div> */}
            <div className="relative z-10 w-full">
              {/* <PricingPreview /> */}
            </div>
          </div>

          {/* CTA Section */}
          <div
            data-section="4"
            className="min-h-screen scroll-snap-align-start relative flex items-center justify-center"
          >
            <div className="relative z-10 w-full">
              {/* <CTASection /> */}
            </div>
          </div>

          {/* Footer Section */}
          {/* <div
          data-section="5"
          className="min-h-screen scroll-snap-align-start relative flex items-center justify-center"
        >
          <div className="relative z-10 w-full">
            <Footer />
          </div>
        </div> */}
        </div>

        {/* Rotating Scroll Indicator */}
        <div className="hidden md:block fixed top-1/2 -left-[350px] transform -translate-y-1/2 w-[500px] h-[500px] z-50">
          {/* Circle Background */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 z-0" fill="none">
            <ellipse
              cx="100"
              cy="100"
              rx="100"
              ry="100"
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="1.5"
              strokeDasharray="0"
            />
          </svg>

          {/* Rotating Indicators */}
          <motion.div
            className="absolute w-full h-full"
            animate={{ rotate: -angle }}
            transition={{ type: "spring", stiffness: 60 }}
          >
            {numberCategories.map((item, i) => {
              const angleDeg = (360 / numberCategories.length) * i;
              const rad = (angleDeg * Math.PI) / 180;

              const radiusX = 250;
              const radiusY = 250;
              const centerX = 250;
              const centerY = 250;


              const dotX = centerX + radiusX * Math.cos(rad);
              const dotY = centerY + radiusY * Math.sin(rad);

              // Posisi angka di luar ellipse
              const numberRadiusOffset = 30;
              const numberX = centerX + (radiusX + numberRadiusOffset) * Math.cos(rad);
              const numberY = centerY + (radiusY + numberRadiusOffset) * Math.sin(rad);


              const isActive = activeSection === i;

              return (
                <React.Fragment key={i}>
                  {/* Bulatan indikator */}
                  <div
                    style={{
                      left: `${dotX}px`,
                      top: `${dotY}px`,
                      transform: `translate(-50%, -50%)`,
                      position: "absolute",
                      zIndex: isActive ? 10 : 1,
                    }}
                    className={`w-2.5 h-2.5 rounded-full 
                    ${isActive ? "w-4 h-4 bg-gray-800 scale-125" : "w-2.5 h-2.5 bg-gray-400"} transition-all duration-300`}
                    onClick={() => scrollToSection(i)}
                  />

                  {/* Angka di luar ellipse */}
                  <div
                    style={{
                      left: `${numberX}px`,
                      top: `${numberY}px`,
                      transform: `translate(-50%, -50%) rotate(${angleDeg}deg)`,
                      position: "absolute",
                    }}
                    className={`select-none transition-all duration-300 font-semibold
    ${isActive ? "text-3xl text-gray-800" : "text-xl text-gray-400"}`}
                  >
                    {item.number}
                  </div>
                </React.Fragment>
              );
            })}
          </motion.div>
          {numberCategories[activeSection] && (
            <div
              key={activeSection}
              className="absolute top-1/2 left-full ml-[70px] transform -translate-y-1/2 text-left 
               opacity-0 translate-x-5 animate-fadeSlideIn"
            >
              <p className="text-2xl font-bold text-emerald-700 w-[350px]">
                {numberCategories[activeSection].label}
              </p>
              <p className="text-sm text-gray-600 w-[300px]">
                {numberCategories[activeSection].description}
              </p>
            </div>
          )}

        </div>
      </div>
    </ThemeProvider>
  )
}