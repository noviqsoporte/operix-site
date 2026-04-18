import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import DiagnosticModal from './components/DiagnosticModal'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import WhatWeSolve from './sections/WhatWeSolve'
import Results from './sections/Results'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const handler = () => setModalOpen(true)
    window.addEventListener('openDiagnosticModal', handler)
    return () => window.removeEventListener('openDiagnosticModal', handler)
  }, [])

  return (
    <main className="min-h-screen bg-[#07070f] text-white overflow-x-hidden">
      <Navbar onOpenModal={() => setModalOpen(true)} />
      <Hero onOpenModal={() => setModalOpen(true)} />
      <HowItWorks />
      <WhatWeSolve />
      <Results />
      <CTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <AnimatePresence>
        {modalOpen && <DiagnosticModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </main>
  )
}
