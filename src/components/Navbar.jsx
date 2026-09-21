import { useCallback, useEffect, useState } from "react"

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#quality", label: "Quality" },
  { href: "#compliance", label: "Compliance" },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const updateFromScroll = useCallback(() => {
    const scrollY = window.scrollY
    setIsScrolled(scrollY > 24)

    const offset = scrollY + 120
    let current = "home"
    navItems.forEach(({ href }) => {
      const id = href.slice(1)
      const section = document.getElementById(id)
      if (section && offset >= section.offsetTop) current = id
    })
    setActiveSection(current)
  }, [])

  useEffect(() => {
    let frame
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        updateFromScroll()
        frame = null
      })
    }
    updateFromScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [updateFromScroll])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl"
          : "border-white/10 bg-slate-950/10 backdrop-blur-[2px]"
      }`}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          aria-label="Shufab home"
        >
          <img
            src={isScrolled || isMenuOpen ? "/assets/shufab-logo-transparent.png" : "/assets/shufab-logo-white.png"}
            alt="Shufab"
            width="537"
            height="161"
            className="h-10 w-auto sm:h-11 lg:h-12"
            loading="eager"
            decoding="async"
          />
        </a>

        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          {navItems.map((item) => {
            const active = activeSection === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? "text-emerald-600"
                    : isScrolled
                      ? "text-slate-700 hover:text-emerald-600"
                      : "text-white/90 hover:text-white"
                }`}
                aria-current={active ? "location" : undefined}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-emerald-500 transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </a>
            )
          })}
          <a
            href="#contact"
            className="ml-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
          >
            Contact Us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((value) => !value)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors md:hidden ${
            isScrolled || isMenuOpen
              ? "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
              : "border-white/25 bg-black/15 text-white hover:bg-white/10"
          }`}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-5 w-6" aria-hidden="true">
            <span className={`absolute left-0 top-0.5 h-0.5 w-6 rounded bg-current transition-all ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-2.5 h-0.5 w-6 rounded bg-current transition-opacity ${isMenuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 top-[18px] h-0.5 w-6 rounded bg-current transition-all ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-slate-200 bg-white transition-[max-height,opacity] duration-300 md:hidden ${
          isMenuOpen ? "max-h-[520px] opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const active = activeSection === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex min-h-12 items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                  active ? "bg-emerald-50 text-emerald-700" : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                }`}
              >
                {item.label}
              </a>
            )
          })}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-emerald-500 px-4 text-base font-semibold text-white hover:bg-emerald-600"
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
