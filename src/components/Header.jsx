import { useState } from 'react'

export default function Header() {
  // Controla si el menú móvil está abierto o cerrado
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Nombre de la tienda */}
          <a
            href="#producto"
            className="text-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
          >
            TechStore
          </a>

          {/* Enlaces en tablet y escritorio */}
          <nav className="hidden md:flex gap-8" aria-label="Navegación principal">
            <a
              href="#producto"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded px-1 transition duration-200"
            >
              Producto
            </a>
            <a
              href="#especificaciones"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded px-1 transition duration-200"
            >
              Especificaciones
            </a>
            <a
              href="#opiniones"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded px-1 transition duration-200"
            >
              Opiniones
            </a>
          </nav>

          {/* Botón hamburguesa solo visible en móvil */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuAbierto ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú desplegable en móvil */}
      {menuAbierto && (
        <nav
          className="md:hidden bg-white border-t border-gray-200 px-4 py-3 flex flex-col gap-2"
          aria-label="Navegación móvil"
        >
          <a
            href="#producto"
            onClick={() => setMenuAbierto(false)}
            className="py-2 px-2 rounded text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          >
            Producto
          </a>
          <a
            href="#especificaciones"
            onClick={() => setMenuAbierto(false)}
            className="py-2 px-2 rounded text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          >
            Especificaciones
          </a>
          <a
            href="#opiniones"
            onClick={() => setMenuAbierto(false)}
            className="py-2 px-2 rounded text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          >
            Opiniones
          </a>
        </nav>
      )}
    </header>
  )
}
