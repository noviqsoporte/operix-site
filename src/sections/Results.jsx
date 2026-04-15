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

export default function Results() {
  return (
    <section id="resultados" className="py-24 px-6 bg-[#07070f]">
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <span className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-4 block text-center">
          IMPACTO REAL COMPROBADO
        </span>

        {/* Título */}
        <h2 className="font-['Syne'] font-extrabold text-4xl md:text-5xl text-white text-center mb-4">
          Resultados que puedes ver.
        </h2>

        {/* Subtítulo */}
        <p className="text-gray-500 text-center mb-16">
          No promesas. Casos reales con números reales.
        </p>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c) => (
            <div
              key={c.name}
              className="bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <span className="text-xs text-[#a5b4fc] bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-full px-3 py-1">
                {c.badge}
              </span>

              <h3 className="font-['Syne'] font-extrabold text-2xl text-white mt-4 mb-2">
                {c.name}
              </h3>

              <p className="italic text-gray-500 text-sm mb-6 border-l-2 border-[#6366f1]/30 pl-4">
                {c.problem}
              </p>

              <div className="grid grid-cols-3 gap-4 mt-6">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-['Syne'] font-extrabold text-2xl text-[#6366f1]">
                      {m.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Texto inferior */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Más casos en camino.{' '}
            <span className="text-[#a5b4fc]">Sé el próximo caso de éxito.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
