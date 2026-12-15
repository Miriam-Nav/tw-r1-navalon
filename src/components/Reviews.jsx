// Recibe el array de opiniones de clientes por props
export default function Reviews({ opiniones }) {
  return (
    <section id="opiniones" className="mt-16 pb-12">
      <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-6">
        Opiniones de clientes
      </h2>

      {/* Rejilla de 1 columna en móvil y 3 columnas desde tablet/escritorio */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {opiniones.map((opinion) => (
          <article
            key={opinion.id}
            className="bg-white p-6 rounded border border-zinc-200 hover:border-zinc-400 hover:-translate-y-0.5 transition duration-200 flex flex-col gap-3"
          >
            {/* Autor y fecha */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-zinc-900">
                {opinion.autor}
              </h3>
              <span className="text-xs text-zinc-500">{opinion.fecha}</span>
            </div>

            {/* Valoración con estrellas */}
            <div
              className="flex text-sm"
              aria-label={`Valoración de ${opinion.estrellas} sobre 5`}
            >
              {[1, 2, 3, 4, 5].map((estrella) => (
                <span
                  key={estrella}
                  className={
                    estrella <= opinion.estrellas
                      ? 'text-amber-400'
                      : 'text-zinc-300'
                  }
                >
                  ★
                </span>
              ))}
            </div>

            {/* Comentario del cliente */}
            <p className="text-sm text-zinc-600 leading-relaxed">
              {opinion.comentario}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
