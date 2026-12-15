# TW-R1 — Ficha de producto tecnológico (TechStore)

Proyecto de la actividad **TW-R1** (*Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*). Se trata de una ficha de producto tecnológico estilo tienda online (auriculares inalámbricos *Nova Pro ANC*) desarrollada con **React**, **Vite** y **Tailwind CSS**, sin archivos CSS propios.

## Instalación y ejecución

Requisitos previos: tener instalado Node.js (versión LTS) y npm.

```bash
# 1. Clonar el repositorio y entrar en la carpeta del proyecto
git clone https://github.com/Miriam-Nav/tw-r1-navalon.git
cd tw-r1-navalon

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Estructura de componentes

Los datos estáticos del producto se guardan en `src/data/producto.js` y se reparten desde `src/App.jsx` mediante **props** a los 5 componentes principales:

- **`Header`** (`src/components/Header.jsx`): cabecera fija con nombre de la tienda, enlaces a `#producto`, `#especificaciones` y `#opiniones`, y menú hamburguesa en móvil controlado con `useState(false)`.
- **`Gallery`** (`src/components/Gallery.jsx`): galería interactiva que guarda el índice de la imagen activa con `useState(0)`. Al pulsar cualquiera de las 4 miniaturas, cambia la imagen principal y marca la miniatura seleccionada.
- **`ProductInfo`** (`src/components/ProductInfo.jsx`): muestra marca, nombre, valoración con estrellas, precio en euros, descripción, selector de color controlado con `useState(producto.opciones[0])`, contador de unidades con `useState(1)` y botón de compra con el total actualizado.
- **`Specs`** (`src/components/Specs.jsx`): tabla responsive de especificaciones técnicas generada con `.map()` usando únicamente clases de utilidad de Tailwind (`overflow-x-auto`, `even:bg-zinc-50`, `hover:bg-orange-50/50`).
- **`Reviews`** (`src/components/Reviews.jsx`): sección con 3 tarjetas de opiniones de clientes en rejilla responsive (`grid-cols-1 md:grid-cols-3`), mostrando autor, fecha, valoración con estrellas y comentario.

## Ampliaciones implementadas

- **Contador de unidades (`+` y `-`)**: implementado en `ProductInfo.jsx` con `useState(1)`, bloqueando el botón `-` cuando la cantidad es 1 y actualizando dinámicamente el precio total.
- **Transiciones suaves**: uso de `transition`, `duration-150` y `duration-200` junto a estados `hover:` y `focus:` en botones, miniaturas, enlaces, filas de tabla y tarjetas de opiniones.

## Origen de recursos y referencias

- **Imágenes**: fotografías libres de derechos obtenidas de [Unsplash](https://unsplash.com).
- **Documentación oficial**: [React](https://react.dev) y [Tailwind CSS](https://tailwindcss.com/docs).
- **Apoyo de IA**: se ha utilizado asistencia de IA para resolver dudas de Tailwind CSS y React, estructurar los componentes y revisar la accesibilidad básica.
