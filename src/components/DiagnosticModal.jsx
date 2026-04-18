import { motion } from 'framer-motion'

export default function DiagnosticModal({ onClose }) {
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
      `https://wa.me/525579701379?text=${encodeURIComponent(mensaje)}`,
      '_blank'
    )
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.97 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-[#0f0f1f] border border-white/10 rounded-t-2xl sm:rounded-2xl p-5 sm:p-8 w-full sm:max-w-md sm:mx-4 relative overflow-y-auto max-h-[92svh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors text-xl leading-none cursor-pointer w-8 h-8 flex items-center justify-center"
          aria-label="Cerrar"
        >
          ✕
        </button>

        <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-white mb-1 pr-8">
          Cuéntanos sobre tu restaurante
        </h2>
        <p className="text-gray-500 text-sm mb-5 sm:mb-6">
          Prepararemos tu sesión de análisis
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="m_nombre" className="text-xs text-gray-400 mb-1 block">
            Nombre completo <span className="text-[#6366f1]">*</span>
          </label>
          <input
            id="m_nombre"
            required
            autoComplete="name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/60 mb-4 transition-colors duration-200"
          />

          <label htmlFor="m_resto" className="text-xs text-gray-400 mb-1 block">
            Nombre del restaurante <span className="text-[#6366f1]">*</span>
          </label>
          <input
            id="m_resto"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/60 mb-4 transition-colors duration-200"
          />

          <label htmlFor="m_whatsapp" className="text-xs text-gray-400 mb-1 block">
            WhatsApp <span className="text-[#6366f1]">*</span>
          </label>
          <input
            id="m_whatsapp"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/60 mb-4 transition-colors duration-200"
          />

          <label htmlFor="m_ciudad" className="text-xs text-gray-400 mb-1 block">
            Ciudad <span className="text-[#6366f1]">*</span>
          </label>
          <input
            id="m_ciudad"
            required
            autoComplete="address-level2"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/60 mb-4 transition-colors duration-200"
          />

          <label htmlFor="m_problema" className="text-xs text-gray-400 mb-1 block">
            ¿Cuál es tu mayor problema?
          </label>
          <select
            id="m_problema"
            className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1]/60 mb-5 sm:mb-6 transition-colors duration-200 cursor-pointer appearance-none"
          >
            <option value="">Selecciona una opción</option>
            <option>Control de inventario y merma</option>
            <option>Reservaciones y atención a clientes</option>
            <option>Control de tareas del equipo</option>
            <option>Cálculo de nómina</option>
            <option>No sé exactamente cuál es mi problema</option>
          </select>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white w-full py-3.5 rounded-xl font-medium transition-colors duration-200 cursor-pointer"
          >
            Quiero mi diagnóstico gratuito →
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  )
}
