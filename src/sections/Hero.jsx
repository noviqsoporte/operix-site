import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
})

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="hero"
      className="min-h-[100svh] flex flex-col justify-center items-center pt-24 pb-16 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Blobs decorativos */}
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#6366f1] opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-[#6366f1] opacity-5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center w-full">
        {/* Badge */}
        <motion.span
          {...fadeUp(0.05)}
          className="inline-flex items-center px-4 py-1.5 rounded-full text-sm text-[#a5b4fc] border border-[#6366f1]/30 bg-[#6366f1]/10 mb-8"
        >
          ⚡ Especialistas en Eficiencia Operativa para Restaurantes
        </motion.span>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.15)}
          className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl md:text-7xl leading-tight mb-6"
        >
          <span className="text-white">Detectamos cuánto dinero estás perdiendo.</span>
          <br />
          <span className="text-[#6366f1]">Y lo eliminamos.</span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          {...fadeUp(0.25)}
          className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Analizamos tu operación completa, identificamos las fugas de dinero y las cerramos con sistemas que trabajan solos.
        </motion.p>

        {/* Botones */}
        <motion.div {...fadeUp(0.35)} className="flex gap-3 sm:gap-4 justify-center flex-wrap">
          <motion.button
            onClick={onOpenModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-medium shadow-lg shadow-[#6366f1]/25 cursor-pointer"
          >
            Agenda tu diagnóstico gratis →
          </motion.button>
          <motion.button
            onClick={() => document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.4)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="border border-white/20 text-white/70 hover:text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-medium cursor-pointer"
          >
            Ver casos de éxito
          </motion.button>
        </motion.div>

        {/* Métricas */}
        <motion.div
          {...fadeUp(0.45)}
          className="mt-14 sm:mt-16 flex gap-6 sm:gap-8 md:gap-16 justify-center flex-wrap items-center"
        >
          <div className="text-center">
            <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-white">70%</div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">reducción en desperdicio</div>
          </div>

          <div className="hidden sm:block w-px h-12 bg-white/10" />

          <div className="text-center">
            <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-white">$10.5k</div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">ahorro mensual promedio</div>
          </div>

          <div className="hidden sm:block w-px h-12 bg-white/10" />

          <div className="text-center">
            <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-white">20min</div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">cierre de nómina (antes 6hrs)</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
