const navLinks = [
  { label: 'Cómo funciona', target: 'como-funciona' },
  { label: 'Qué resolvemos', target: 'que-resolvemos' },
  { label: 'Casos de éxito', target: 'resultados' },
]

export default function Footer() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-[#07070f]">
      <div className="max-w-5xl mx-auto flex justify-between items-center flex-wrap gap-6">
        {/* Izquierda */}
        <div>
          <span className="font-['Syne'] font-extrabold text-xl">
            OPER<span className="text-[#6366f1]">IX</span>
          </span>
          <p className="text-gray-600 text-sm mt-1">
            Especialistas en Eficiencia Operativa para Restaurantes
          </p>
        </div>

        {/* Centro */}
        <nav className="flex gap-6 text-sm text-gray-500">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="hover:text-white transition-colors duration-200"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Derecha */}
        <div className="text-right">
          <a
            href="https://wa.me/525573898570"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a5b4fc] hover:text-white transition-colors"
          >
            WhatsApp →
          </a>
          <p className="text-gray-700 text-xs mt-2">
            © 2026 Operix. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
