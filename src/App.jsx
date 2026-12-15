import { producto } from './data/producto'
import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

export default function App() {
      return (
      <div className="min-h-screen bg-white text-zinc-900">
        <Header />

        <main id="producto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Rejilla de 1 columna en móvil/tablet y 2 columnas en escritorio */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <Gallery imagenes={producto.imagenes} nombre={producto.nombre} />
            <ProductInfo producto={producto} />
          </div>

          {/* Tabla de especificaciones y opiniones de clientes */}
          <Specs especificaciones={producto.especificaciones} />
          <Reviews opiniones={producto.opiniones} />
        </main>
      </div>
      )
}
