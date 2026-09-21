"use client"

import { useCallback, useEffect, useState } from "react"

const heroImages = [
  {
    src: "/assets/shufab/shufab-footwear-production-floor.webp",
    alt: "Shufab footwear production floor with organized manufacturing lines",
    position: "center center",
  },
  {
    src: "/assets/shufab/shufab-automated-footwear-manufacturing-line.webp",
    alt: "Automated footwear manufacturing machinery inside the Shufab facility",
    position: "center center",
  },
]

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 80)
    const interval = window.setInterval(() => {
      setCurrentImageIndex((current) => (current + 1) % heroImages.length)
    }, 5600)

    return () => {
      window.clearTimeout(timer)
      window.clearInterval(interval)
    }
  }, [])

  const scrollToSection = useCallback((sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-[620px] h-[100svh] max-h-[940px] flex items-center overflow-hidden bg-slate-950 sm:min-h-[680px]"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-live="off">
        {heroImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={index === currentImageIndex ? image.alt : ""}
            aria-hidden={index !== currentImageIndex}
            width="1920"
            height="1080"
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
              index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-[1.025]"
            }`}
            style={{ objectPosition: image.position }}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.88)_0%,rgba(2,6,23,0.68)_43%,rgba(2,6,23,0.22)_78%,rgba(2,6,23,0.08)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/55 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="max-w-4xl">
          <div
            className={`transition-all duration-700 ease-out ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Integrated Footwear Manufacturing
            </div>

            <h1 id="hero-heading" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-[-0.03em] mb-6">
              Manufacturing built around
              <span className="block mt-2 text-transparent bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text">
                precision, scale & quality.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-200/95 max-w-2xl leading-relaxed mb-8 sm:mb-10">
              Shufab brings advanced processes, experienced teams and vertically integrated capabilities together to
              deliver dependable footwear manufacturing for global brands.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("manufacturing")}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-500 px-6 sm:px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Explore Manufacturing
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 sm:px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-slate-950 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 sm:mt-12 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-3 transition-all duration-700 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {["3 Production Units", "Cut-to-Box Integration", "SLCP-Approved Facility"].map((item) => (
            <div key={item} className="rounded-xl border border-white/15 bg-slate-950/25 px-4 py-3 text-sm font-medium text-white/90 backdrop-blur-md">
              <span className="mr-2 text-emerald-400">●</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute z-20 bottom-6 sm:bottom-8 right-4 sm:right-8 flex items-center gap-2" role="tablist" aria-label="Hero image navigation">
        {heroImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setCurrentImageIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/80 ${
              index === currentImageIndex ? "w-10 bg-emerald-400" : "w-5 bg-white/45 hover:bg-white/70"
            }`}
            aria-label={`Show hero image ${index + 1}`}
            role="tab"
            aria-selected={index === currentImageIndex}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
