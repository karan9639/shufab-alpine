import { Suspense, lazy, useEffect, useState } from "react"
import ErrorBoundary from "./components/ErrorBoundary"
import LoadingSpinner from "./components/LoadingSpinner"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Footer from "./components/Footer"

const About = lazy(() => import("./components/About"))
const ManufacturingShowcase = lazy(() => import("./components/ManufacturingShowcase"))
const GroupCompanies = lazy(() => import("./components/GroupCompanies"))
const ManagementTeam = lazy(() => import("./components/ManagementTeam"))
const Milestones = lazy(() => import("./components/Milestones"))
const OtherVerticals = lazy(() => import("./components/OtherVerticals"))
const Quality = lazy(() => import("./components/Quality"))
const Compliance = lazy(() => import("./components/Compliance"))
const Conclusion = lazy(() => import("./components/Conclusion"))

const SectionFallback = () => (
  <div className="flex min-h-32 items-center justify-center bg-background" aria-live="polite">
    <LoadingSpinner text="Loading section..." />
  </div>
)

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"
    document.documentElement.style.scrollPaddingTop = "88px"
    return () => {
      document.documentElement.style.scrollBehavior = "auto"
    }
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen overflow-x-clip bg-background text-foreground">
        <header>
          <Navbar />
        </header>

        <main id="main-content" tabIndex="-1" className="outline-none">
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <About />
            <ManufacturingShowcase />
            <GroupCompanies />
            <ManagementTeam />
            <Milestones />
            <OtherVerticals />
            <Quality />
            <Compliance />
            <Conclusion />
          </Suspense>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </ErrorBoundary>
  )
}

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`fixed bottom-5 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 sm:bottom-7 sm:right-7 ${
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 10 7-7 7 7M12 3v18" />
      </svg>
    </button>
  )
}

export default App
