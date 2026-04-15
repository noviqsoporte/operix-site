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

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 px-6 bg-[#07070f]">
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <span className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-4 block text-center">
          CÓMO FUNCIONA
        </span>

        {/* Título */}
        <h2 className="font-['Syne'] font-extrabold text-4xl md:text-5xl text-white text-center mb-4">
          Tres pasos. Sin complicaciones.
        </h2>

        {/* Subtítulo */}
        <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">
          Sin desaparecer después de la entrega.
        </p>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#6366f1]/40 transition-all duration-300"
            >
              <div className="font-['Syne'] text-5xl font-extrabold text-[#6366f1]/20 mb-4">
                {step.number}
              </div>
              <div className="font-['Syne'] font-bold text-xl text-white mb-3">
                {step.title}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/525573898570?text=Hola%20Operix%2C%20quiero%20mi%20diagn%C3%B3stico%20gratuito"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#a5b4fc] hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Quiero empezar con mi diagnóstico →
          </a>
        </div>
      </div>
    </section>
  )
}
