import { motion } from 'framer-motion'

const cases = [
  {
    badge: 'Caso 1 · Restaurante',
    name: 'El Pulpo Negro',
    problem:
      'El equipo dedicaba un día completo cada semana al conteo de inventario. Compras de más, merma sin control y sin visibilidad en tiempo real.',
    metrics: [
      { value: '70%', label: 'reducción en desperdicio' },
      { value: '$10.5k', label: 'ahorro mensual' },
      { value: '15min', label: 'gestión diaria (antes 2hrs)' },
    ],
  },
  {
    badge: 'Caso 2 · Empresarial',
    name: 'Constructora EXTEPAR',
    problem:
      'El cierre de nómina semanal para 80+ trabajadores en múltiples obras tomaba más de 6 horas con errores frecuentes en horas extra.',
    metrics: [
      { value: '20min', label: 'cierre de nómina (antes 6hrs)' },
      { value: '0%', label: 'errores en nómina' },
      { value: '100%', label: 'visibilidad de costos' },
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function Results() {
  return (
    <section id="resultados" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#07070f]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-4 block text-center"
          >
            IMPACTO REAL COMPROBADO
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl md:text-5xl text-white text-center mb-4"
          >
            Resultados que puedes ver.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-gray-500 text-center mb-12 sm:mb-16"
          >
            No promesas. Casos reales con números reales.
          </motion.p>
        </motion.div>

        {/* Tarjetas */}
        <motion.div
          className="grid sm:grid-cols-2 gap-5 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {cases.map((c) => (
            <motion.div
              key={c.name}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(99,102,241,0.35)' }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 cursor-default"
            >
              <span className="text-xs text-[#a5b4fc] bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-full px-3 py-1">
                {c.badge}
              </span>

              <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-xl sm:text-2xl text-white mt-4 mb-2">
                {c.name}
              </h3>

              <p className="italic text-gray-500 text-sm mb-6 border-l-2 border-[#6366f1]/30 pl-4">
                {c.problem}
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-lg sm:text-2xl text-[#6366f1]">
                      {m.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Texto inferior */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 text-sm">
            Más casos en camino.{' '}
            <span className="text-[#a5b4fc]">Sé el próximo caso de éxito.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
