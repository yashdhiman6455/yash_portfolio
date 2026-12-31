import { useCallback, useState, lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Architecture from './components/Architecture'
import ResumeCTA from './components/ResumeCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import TechStrip from './components/shared/TechStrip'
import { EASE } from './lib/motion'

const ProjectCaseStudy = lazy(() => import('./components/ProjectCaseStudy'))
const DemoCredentialsModal = lazy(() => import('./components/DemoCredentialsModal'))

export default function App() {
  useSmoothScroll()
  const reduce = useReducedMotion()

  const [activeProject, setActiveProject] = useState(null)
  const [credentialsProject, setCredentialsProject] = useState(null)

  const openCaseStudy = useCallback((project) => setActiveProject(project), [])
  const closeCaseStudy = useCallback(() => setActiveProject(null), [])
  const showCredentials = useCallback((project) => setCredentialsProject(project), [])
  const closeCredentials = useCallback(() => setCredentialsProject(null), [])

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="site-grain pointer-events-none fixed inset-0 z-[9998]" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-card focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-[var(--shadow-card)] focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <Navbar />

      <motion.main
        id="main-content"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <Hero />
        <TechStrip />
        <About />
        <Experience />
        <Skills />
        <Projects onOpenCaseStudy={openCaseStudy} onShowCredentials={showCredentials} />
        <Architecture />
        <ResumeCTA />
        <Contact />
      </motion.main>

      <Footer />

      <Suspense fallback={null}>
        <ProjectCaseStudy project={activeProject} onClose={closeCaseStudy} />
        <DemoCredentialsModal project={credentialsProject} onClose={closeCredentials} />
      </Suspense>
    </div>
  )
}
