export default function CTA({ onOpenModal }) {
  return (
    <section id="cta" className="py-24 px-6 bg-[#0a0a14]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Label */}
        <span className="text-[#6366f1] text-xs font-medium tracking-widest uppercase mb-6 block">
          ¿LISTO PARA EMPEZAR?
        </span>

        {/* Título */}
        <h2 className="font-['Syne'] font-extrabold text-4xl md:text-6xl text-white mb-6">
          ¿Cuánto dinero está perdiendo tu restaurante hoy?
        </h2>

        {/* Subtítulo */}
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          La mayoría de los dueños no lo saben con exactitud. Nosotros sí podemos decírtelo.
          Agenda una llamada gratuita de 20 minutos y te damos un diagnóstico inicial sin costo
          ni compromiso.
        </p>

        {/* Botón */}
        <button
          onClick={onOpenModal}
          className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-10 py-5 rounded-full font-medium text-lg transition-all duration-200 hover:scale-105 inline-block shadow-lg shadow-[#6366f1]/20"
        >
          Quiero saber cuánto estoy perdiendo →
        </button>

        {/* Nota */}
        <p className="mt-6 text-gray-600 text-sm">
          Sin costo · Sin compromiso · Respuesta en menos de 24hrs
        </p>
      </div>
    </section>
  )
}
