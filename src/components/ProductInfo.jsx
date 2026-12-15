import { useState } from 'react'

// Formatea un número como precio en euros
function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(valor)
}

// Recibe el objeto producto por props
export default function ProductInfo({ producto }) {
  // Guarda la opción elegida y las unidades
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(producto.opciones[0])
  const [unidades, setUnidades] = useState(1)

  const total = producto.precio * unidades
  const estrellasRellenas = Math.round(producto.valoracion)

  return (
    <div className="flex flex-col gap-5">
      {/* Marca y nombre */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          {producto.marca}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">
          {producto.nombre}
        </h1>
      </div>

      {/* Valoración con estrellas */}
      <div className="flex items-center gap-2">
        <div
          className="flex text-base"
          aria-label={`Valoración de ${producto.valoracion} sobre 5`}
        >
          {[1, 2, 3, 4, 5].map((estrella) => (
            <span
              key={estrella}
              className={
                estrella <= estrellasRellenas ? 'text-amber-400' : 'text-zinc-300'
              }
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-sm font-semibold text-zinc-800">
          {producto.valoracion}
        </span>
        <a
          href="#opiniones"
          className="text-sm text-zinc-500 underline hover:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded"
        >
          {producto.totalOpiniones} opiniones
        </a>
      </div>

      {/* Precio y disponibilidad */}
      <div className="border-y border-zinc-200 py-4">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-zinc-900">
            {formatearPrecio(producto.precio)}
          </span>
          {unidades > 1 && (
            <span className="text-sm text-zinc-500">
              Total ({unidades} uds.): {formatearPrecio(total)}
            </span>
          )}
        </div>
        <p className="text-xs font-medium text-emerald-700 mt-1">
          En stock · Envío gratis en 24/48 h
        </p>
      </div>

      {/* Descripción */}
      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
        {producto.descripcion}
      </p>

      {/* Selector de versión */}
      <div>
        <p className="text-sm font-medium text-zinc-900 mb-2">
          Color: <span className="text-zinc-600">{opcionSeleccionada.nombre}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {producto.opciones.map((opcion) => {
            const activa = opcionSeleccionada.id === opcion.id
            return (
              <button
                key={opcion.id}
                type="button"
                onClick={() => setOpcionSeleccionada(opcion)}
                aria-pressed={activa}
                className={`flex items-center gap-2 px-3 py-2 rounded border text-sm font-medium hover:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200 ${activa
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-300 bg-white text-zinc-800'
                  }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border border-zinc-400 ${opcion.colorClase}`}
                  aria-hidden="true"
                ></span>
                {opcion.nombre}
              </button>
            )
          })}
        </div>
      </div>

      {/* Contador y botón de compra en la misma fila desde sm */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <div className="inline-flex items-center justify-between border border-zinc-300 rounded bg-white">
          <button
            type="button"
            onClick={() => setUnidades((prev) => Math.max(1, prev - 1))}
            disabled={unidades === 1}
            aria-label="Restar una unidad"
            className="px-4 py-2.5 text-base font-medium text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-l disabled:opacity-40 disabled:cursor-not-allowed transition duration-150"
          >
            -
          </button>
          <span className="px-4 py-2.5 text-sm font-semibold text-zinc-900 min-w-10 text-center">
            {unidades}
          </span>
          <button
            type="button"
            onClick={() => setUnidades((prev) => prev + 1)}
            aria-label="Sumar una unidad"
            className="px-4 py-2.5 text-base font-medium text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-r transition duration-150"
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="flex-1 px-6 py-3 rounded bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition duration-200"
        >
          Añadir al carrito · {formatearPrecio(total)}
        </button>
      </div>
    </div>
  )
}
