const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#quality", label: "Quality" },
  { href: "#compliance", label: "Compliance" },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-slate-950 text-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.75fr_1.3fr] lg:gap-14">
          <div>
            <a href="#home" className="inline-flex rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
              <img
                src="/assets/shufab-logo-white.png"
                alt="Shufab"
                width="537"
                height="161"
                className="h-11 w-auto sm:h-12"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Footwear manufacturing built around quality, vertical integration, automation and dependable execution for global brands.
            </p>
            <a
              href="https://in.linkedin.com/company/shufab"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Visit Shufab on LinkedIn"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Quick Links</h2>
            <div className="mt-4 h-0.5 w-10 rounded-full bg-emerald-400" aria-hidden="true" />
            <nav className="mt-5" aria-label="Footer navigation">
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-sm text-slate-300 transition-colors hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Contact & Manufacturing</h2>
            <div className="mt-4 h-0.5 w-10 rounded-full bg-emerald-400" aria-hidden="true" />
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">Company</p>
                <p className="mt-2 font-semibold text-white">Shufab Group of Companies</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Footwear manufacturer serving international and domestic brand programs.</p>
                <a
                  href="mailto:info@shufab.com"
                  className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  info@shufab.com
                </a>
              </div>

              <address className="not-italic rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">Manufacturing Address</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Khasra No. 1557/949/2/1-P, 949/2/2-P<br />
                  Village Khandsa, Behrampur Road<br />
                  38 KM Mile Stone, Delhi–Jaipur Highway<br />
                  Gurugram, Haryana 122001, India
                </p>
              </address>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} Shufab. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Established 2019</span>
            <a href="/sitemap.xml" className="transition-colors hover:text-emerald-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
