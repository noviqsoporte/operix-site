import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function CTA({ onOpenModal }) {
  return (
    <section id="cta" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0a0a14]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-6 block"
          >
            ¿LISTO PARA EMPEZAR?
          </motion.span>

          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl md:text-6xl text-white mb-6"
          >
            ¿Cuánto dinero está perdiendo tu restaurante hoy?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-10"
          >
            La mayoría de los dueños no lo saben con exactitud. Nosotros sí podemos decírtelo.
            Agenda una llamada gratuita de 20 minutos y te damos un diagnóstico inicial sin costo
            ni compromiso.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5, ease: 'easeOut' }}>
            <motion.button
              onClick={onOpenModal}
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(99,102,241,0.35)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-medium text-base sm:text-lg inline-block shadow-lg shadow-[#6366f1]/20 cursor-pointer"
            >
              Quiero saber cuánto estoy perdiendo →
            </motion.button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mt-6 text-gray-600 text-sm"
          >
            Sin costo · Sin compromiso · Respuesta en menos de 24hrs
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
