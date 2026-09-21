"use client"

import { useEffect, useRef, useState } from "react"

const processes = [
  {
    step: "01",
    title: "Sole Moulding",
    description: "Controlled moulding and compression processes support consistent sole production and repeatable output.",
    image: "/assets/shufab/shufab-sole-moulding-production.webp",
    alt: "Shufab operator working at a footwear sole moulding press",
  },
  {
    step: "02",
    title: "Production Stitching",
    description: "Dedicated stitching equipment helps maintain clean construction and precision across footwear components.",
    image: "/assets/shufab/shufab-upper-stitching-machine.webp",
    alt: "Industrial stitching machine sewing a footwear component at Shufab",
  },
  {
    step: "03",
    title: "Digital Material Cutting",
    description: "Computer-controlled cutting brings speed and repeatability to material preparation before assembly.",
    image: "/assets/shufab/shufab-digital-material-cutting.webp",
    alt: "Automated digital cutting machine processing footwear material in the Shufab facility",
  },
  {
    step: "04",
    title: "Branding & Finishing",
    description: "Final detailing and branding processes complete the product with close attention to finish quality.",
    image: "/assets/shufab/shufab-footwear-branding-finishing.webp",
    alt: "Footwear component receiving a branding and finishing treatment at Shufab",
  },
]

const ManufacturingShowcase = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "80px" },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="manufacturing"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-950 py-20 sm:py-24"
      aria-labelledby="manufacturing-heading"
    >
      <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14 items-end mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div>
            <span className="inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Inside Shufab
            </span>
            <h2 id="manufacturing-heading" className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-[-0.025em]">
              A closer look at the manufacturing process
            </h2>
          </div>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300 lg:justify-self-end">
            From component preparation to finishing, each stage is supported by focused equipment, skilled operators and
            a production environment designed for dependable execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {processes.map((process, index) => (
            <article
              key={process.title}
              className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-2xl shadow-black/10 transition-all duration-700 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-white/[0.065] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${120 + index * 90}ms` }}
            >
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={process.image}
                  alt={process.alt}
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent opacity-80" aria-hidden="true" />
                <div className="absolute left-4 top-4 sm:left-5 sm:top-5 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1.5 text-xs font-bold tracking-[0.16em] text-white backdrop-blur-md">
                  {process.step}
                </div>
              </div>
              <div className="p-5 sm:p-6 lg:p-7">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors duration-300">
                  {process.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-400">{process.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className={`mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] px-5 sm:px-7 py-5 sm:py-6 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div>
            <p className="font-semibold text-white">Built to support end-to-end footwear execution.</p>
            <p className="mt-1 text-sm text-slate-400">Explore the systems behind Shufab's quality and compliance standards.</p>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById("quality")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          >
            See Quality Standards
          </button>
        </div>
      </div>
    </section>
  )
}

export default ManufacturingShowcase
