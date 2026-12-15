// Datos del producto tecnológico
export const producto = {
  nombre: 'Auriculares Nova Pro ANC',
  marca: 'SoundLab',
  precio: 149.9,
  valoracion: 4.7,
  totalOpiniones: 128,
  descripcion:
    'Auriculares inalámbricos circumaurales con cancelación activa de ruido, hasta 40 horas de autonomía y carga rápida por USB-C. Diseñados para ofrecer sonido equilibrado y comodidad durante todo el día.',
  imagenes: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      alt: 'Auriculares Nova Pro ANC vista principal',
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
      alt: 'Auriculares Nova Pro ANC vista lateral',
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80',
      alt: 'Auriculares Nova Pro ANC detalle de diadema y almohadillas',
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
      alt: 'Auriculares Nova Pro ANC sobre escritorio',
    },
  ],
  opciones: [
    { id: 'negro', nombre: 'Negro mate', colorClase: 'bg-gray-900' },
    { id: 'plata', nombre: 'Plata', colorClase: 'bg-gray-300' },
    { id: 'azul', nombre: 'Azul noche', colorClase: 'bg-indigo-900' },
  ],
  especificaciones: [
    { caracteristica: 'Conectividad', valor: 'Bluetooth 5.3 + Cable jack 3,5 mm' },
    { caracteristica: 'Cancelación de ruido', valor: 'Activa híbrida (ANC) hasta 42 dB' },
    { caracteristica: 'Autonomía', valor: 'Hasta 40 horas (30 h con ANC)' },
    { caracteristica: 'Carga rápida', valor: '10 min de carga = 5 horas de uso (USB-C)' },
    { caracteristica: 'Drivers', valor: 'Dinámicos de 40 mm' },
    { caracteristica: 'Peso', valor: '255 g' },
  ],
  opiniones: [
    {
      id: 1,
      autor: 'Lucía G.',
      estrellas: 5,
      fecha: '12/11/2026',
      comentario:
        'La cancelación de ruido en el transporte público es una maravilla y no aprietan nada tras varias horas estudiando.',
    },
    {
      id: 2,
      autor: 'Marc T.',
      estrellas: 5,
      fecha: '28/10/2026',
      comentario:
        'Batería interminable y sonido muy limpio. Por este precio cuesta encontrar algo mejor.',
    },
    {
      id: 3,
      autor: 'Paula R.',
      estrellas: 4,
      fecha: '05/10/2026',
      comentario:
        'Muy cómodos y se conectan al instante con el portátil y el móvil. El estuche es un poco grande, pero protege bien.',
    },
  ],
}
