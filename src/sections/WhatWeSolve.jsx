import { motion } from 'framer-motion'

const problems = [
  {
    emoji: '📦',
    title: '¿Tu inventario todavía se hace a mano?',
    description:
      'Cada semana tu equipo pierde horas contando lo que hay en cocina. Mientras tanto, compras de más, se echa a perder producto y no tienes visibilidad en tiempo real.',
  },
  {
    emoji: '💬',
    title: '¿Pierdes reservaciones fuera de horario?',
    description:
      'Cuando tu restaurante cierra, los clientes siguen escribiendo por WhatsApp. Sin respuesta automática, esas mesas se van con la competencia.',
  },
  {
    emoji: '👥',
    title: '¿No sabes qué está haciendo tu equipo?',
    description:
      'Sin un sistema de tareas claro, cada turno depende de que alguien recuerde qué falta. Los errores se repiten y tú te enteras demasiado tarde.',
  },
  {
    emoji: '💰',
    title: '¿Tu nómina todavía tarda horas en cerrarse?',
    description:
      'Calcular horas extra, ausencias y deducciones a mano genera errores que cuestan dinero y conflictos con tu equipo.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function WhatWeSolve() {
  return (
    <section id="que-resolvemos" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0a0a14]">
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
            QUÉ RESOLVEMOS
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl md:text-5xl text-white text-center mb-4"
          >
            Problemas reales que te cuestan dinero cada día.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-gray-500 text-center mb-12 sm:mb-16 max-w-xl mx-auto"
          >
            Si tu restaurante tiene alguno de estos problemas, estamos hablando del mismo idioma.
          </motion.p>
        </motion.div>

        {/* Tarjetas */}
        <motion.div
          className="grid sm:grid-cols-2 gap-4 sm:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(99,102,241,0.35)' }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 cursor-default"
            >
              <div className="text-2xl mb-4">{problem.emoji}</div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-base sm:text-lg text-white mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="mt-10 sm:mt-12 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-2xl p-6 sm:p-8 text-center"
        >
          <p className="text-white font-['Plus_Jakarta_Sans'] font-bold text-lg sm:text-xl mb-2">
            ¿Tu restaurante tiene alguno de estos problemas?
          </p>
          <p className="text-gray-400 mb-6 text-sm">
            Agenda una llamada de 20 minutos y lo analizamos juntos, sin costo.
          </p>
          <motion.a
            href="https://wa.me/525579701379?text=Hola%20Operix%2C%20quiero%20mi%20diagn%C3%B3stico%20gratuito"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-6 sm:px-8 py-3 rounded-full font-medium inline-block cursor-pointer shadow-lg shadow-[#6366f1]/20"
          >
            Agenda tu diagnóstico gratis →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
