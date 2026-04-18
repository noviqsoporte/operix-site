import { useState, useEffect } from 'react'

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Cómo funciona', target: 'como-funciona' },
    { label: 'Qué resolvemos', target: 'que-resolvemos' },
    { label: 'Casos de éxito', target: 'resultados' },
  ]

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#07070f]/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl tracking-tight">
          <span className="text-white">OPER</span>
          <span className="text-[#6366f1]">IX</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.target}>
              <button
                onClick={() => scrollTo(link.target)}
                className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          onClick={onOpenModal}
          className="hidden md:inline-block bg-[#6366f1] hover:bg-[#4f46e5] text-white text-sm font-medium px-5 py-2 rounded-full transition-colors duration-200"
        >
          Diagnóstico gratis
        </button>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-64 bg-[#07070f]/95 backdrop-blur-md' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col px-6 pb-6 gap-4">
          {links.map((link) => (
            <li key={link.target}>
              <button
                onClick={() => scrollTo(link.target)}
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => { onOpenModal(); setMenuOpen(false) }}
              className="bg-[#6366f1] hover:bg-[#4f46e5] text-white text-sm font-medium px-5 py-2 rounded-full transition-colors"
            >
              Diagnóstico gratis
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
