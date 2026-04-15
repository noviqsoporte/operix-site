export default function Hero({ onOpenModal }) {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center pt-24 pb-16 px-6 relative overflow-hidden"
    >
      {/* Blob decorativo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#6366f1] opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm text-[#a5b4fc] border border-[#6366f1]/30 bg-[#6366f1]/10 mb-8 fade-up-1">
          ⚡ Especialistas en Eficiencia Operativa para Restaurantes
        </span>

        {/* Headline */}
        <h1 className="font-['Syne'] font-extrabold text-5xl md:text-7xl leading-none mb-6 fade-up-2">
          <span className="text-white">Detectamos cuánto dinero estás perdiendo.</span>
          <br />
          <span className="text-[#6366f1]">Y lo eliminamos.</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 fade-up-3">
          Analizamos tu operación completa, identificamos las fugas de dinero y las cerramos con sistemas que trabajan solos.
        </p>

        {/* Botones */}
        <div className="flex gap-4 justify-center flex-wrap fade-up-4">
          <button
            onClick={onOpenModal}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-8 py-4 rounded-full font-medium transition-all duration-200 hover:scale-105"
          >
            Agenda tu diagnóstico gratis →
          </button>
          <button
            onClick={() => document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-white/20 text-white/70 hover:text-white hover:border-white/40 px-8 py-4 rounded-full font-medium transition-all duration-200"
          >
            Ver casos de éxito
          </button>
        </div>

        {/* Métricas */}
        <div className="mt-16 flex gap-8 md:gap-16 justify-center flex-wrap items-center">
          <div className="text-center">
            <div className="font-['Syne'] font-extrabold text-3xl text-white">70%</div>
            <div className="text-sm text-gray-500 mt-1">reducción en desperdicio</div>
          </div>

          <div className="hidden md:block w-px h-12 bg-white/10" />

          <div className="text-center">
            <div className="font-['Syne'] font-extrabold text-3xl text-white">$10.5k</div>
            <div className="text-sm text-gray-500 mt-1">ahorro mensual promedio</div>
          </div>

          <div className="hidden md:block w-px h-12 bg-white/10" />

          <div className="text-center">
            <div className="font-['Syne'] font-extrabold text-3xl text-white">20min</div>
            <div className="text-sm text-gray-500 mt-1">cierre de nómina (antes 6hrs)</div>
          </div>
        </div>
      </div>
    </section>
  )
}
