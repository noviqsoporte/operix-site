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

export default function WhatWeSolve() {
  return (
    <section id="que-resolvemos" className="py-24 px-6 bg-[#0a0a14]">
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <span className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-4 block text-center">
          QUÉ RESOLVEMOS
        </span>

        {/* Título */}
        <h2 className="font-['Syne'] font-extrabold text-4xl md:text-5xl text-white text-center mb-4">
          Problemas reales que te cuestan dinero cada día.
        </h2>

        {/* Subtítulo */}
        <p className="text-gray-500 text-center mb-16">
          Si tu restaurante tiene alguno de estos problemas, estamos hablando del mismo idioma.
        </p>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-2 gap-5">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-[#6366f1]/30 hover:bg-white/[0.07] transition-all duration-300 group"
            >
              <div className="text-2xl mb-4">{problem.emoji}</div>
              <h3 className="font-['Syne'] font-bold text-lg text-white mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Banner CTA */}
        <div className="mt-12 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-2xl p-8 text-center">
          <p className="text-white font-['Syne'] font-bold text-xl mb-2">
            ¿Tu restaurante tiene alguno de estos problemas?
          </p>
          <p className="text-gray-400 mb-6 text-sm">
            Agenda una llamada de 20 minutos y lo analizamos juntos, sin costo.
          </p>
          <a
            href="https://wa.me/525573898570?text=Hola%20Operix%2C%20quiero%20mi%20diagn%C3%B3stico%20gratuito"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-8 py-3 rounded-full font-medium transition-all duration-200 hover:scale-105 inline-block"
          >
            Agenda tu diagnóstico gratis →
          </a>
        </div>
      </div>
    </section>
  )
}
