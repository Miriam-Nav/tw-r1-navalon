import { useState } from 'react'

// Recibe el array de imágenes y el nombre del producto por props
export default function Gallery({ imagenes, nombre }) {
  // Guarda el índice de la imagen seleccionada
  const [indiceActivo, setIndiceActivo] = useState(0)
  const imagenActual = imagenes[indiceActivo]

  return (
    <div>
      {/* Imagen principal */}
      <img
        src={imagenActual.url}
        alt={imagenActual.alt || nombre}
        className="w-full h-80 sm:h-96 object-cover rounded bg-zinc-100 border border-zinc-200"
      />

        {/* Miniaturas clicables */}
        <div className="grid grid-cols-4 gap-3 mt-3">
          {imagenes.map((img, index) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setIndiceActivo(index)}
              aria-label={`Ver imagen ${index + 1} de ${nombre}`}
              aria-pressed={indiceActivo === index}
              className={`rounded overflow-hidden bg-zinc-100 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200 ${indiceActivo === index
                  ? 'border-2 border-zinc-900'
                  : 'border border-zinc-200'
                }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-20 object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      )
}
