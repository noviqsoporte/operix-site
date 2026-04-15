export default function DiagnosticModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const nombre = e.target.m_nombre.value
    const resto = e.target.m_resto.value
    const whatsapp = e.target.m_whatsapp.value
    const ciudad = e.target.m_ciudad.value
    const problema = e.target.m_problema.value

    const mensaje = `Hola Operix, quiero mi diagnóstico gratuito.

Nombre: ${nombre}
Restaurante: ${resto}
WhatsApp: ${whatsapp}
Ciudad: ${ciudad}
Mayor problema: ${problema || 'No especificado'}`

    window.open(
      `https://wa.me/525573898570?text=${encodeURIComponent(mensaje)}`,
      '_blank'
    )
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[#0f0f1f] border border-white/10 rounded-2xl p-8 max-w-md w-full mx-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors text-xl leading-none"
          aria-label="Cerrar"
        >
          ✕
        </button>

        <h2 className="font-['Syne'] font-bold text-xl text-white mb-1">
          Cuéntanos sobre tu restaurante
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Prepararemos tu sesión de análisis
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="m_nombre" className="text-xs text-gray-400 mb-1 block">
            Nombre completo
          </label>
          <input
            id="m_nombre"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/50 mb-4"
          />

          <label htmlFor="m_resto" className="text-xs text-gray-400 mb-1 block">
            Nombre del restaurante
          </label>
          <input
            id="m_resto"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/50 mb-4"
          />

          <label htmlFor="m_whatsapp" className="text-xs text-gray-400 mb-1 block">
            WhatsApp
          </label>
          <input
            id="m_whatsapp"
            type="tel"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/50 mb-4"
          />

          <label htmlFor="m_ciudad" className="text-xs text-gray-400 mb-1 block">
            Ciudad
          </label>
          <input
            id="m_ciudad"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/50 mb-4"
          />

          <label htmlFor="m_problema" className="text-xs text-gray-400 mb-1 block">
            ¿Cuál es tu mayor problema?
          </label>
          <select
            id="m_problema"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/50 mb-6"
          >
            <option value="">Selecciona una opción</option>
            <option>Control de inventario y merma</option>
            <option>Reservaciones y atención a clientes</option>
            <option>Control de tareas del equipo</option>
            <option>Cálculo de nómina</option>
            <option>No sé exactamente cuál es mi problema</option>
          </select>

          <button
            type="submit"
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white w-full py-3 rounded-xl font-medium transition-all duration-200"
          >
            Quiero mi diagnóstico gratuito →
          </button>
        </form>
      </div>
    </div>
  )
}
