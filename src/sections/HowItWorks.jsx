import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Visitamos tu restaurante, analizamos tus procesos y cuantificamos exactamente cuánto estás perdiendo cada mes.',
  },
  {
    number: '02',
    title: 'Propuesta a medida',
    description:
      'Te presentamos la solución específica para tu operación con el retorno de inversión estimado antes de cualquier compromiso.',
  },
  {
    number: '03',
    title: 'Implementación y seguimiento',
    description:
      'Instalamos el sistema, capacitamos a tu equipo y nos quedamos contigo. No desaparecemos después de la entrega.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#07070f]">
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
            CÓMO FUNCIONA
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl md:text-5xl text-white text-center mb-4"
          >
            Tres pasos. Sin complicaciones.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-gray-500 text-center mb-12 sm:mb-16 max-w-xl mx-auto"
          >
            Sin desaparecer después de la entrega.
          </motion.p>
        </motion.div>

        {/* Tarjetas */}
        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(99,102,241,0.45)' }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 cursor-default"
            >
              <div className="font-['Plus_Jakarta_Sans'] text-5xl font-extrabold text-[#6366f1]/20 mb-4">
                {step.number}
              </div>
              <div className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-white mb-3">
                {step.title}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 sm:mt-12 text-center"
        >
          <a
            href="https://wa.me/525579701379?text=Hola%20Operix%2C%20quiero%20mi%20diagn%C3%B3stico%20gratuito"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#a5b4fc] hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Quiero empezar con mi diagnóstico →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
