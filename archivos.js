// Carpetas y archivos de la sección "Archivos".
// Para sumar algo: copiar el archivo dentro de archivos/<carpeta>/ y agregar una línea acá.
// tipo: 'pdf' | 'imagen' | 'audio' | 'video' | 'link'
// Una carpeta con `playlist` (el id que va después de "list=" en el link de YouTube) no lleva
// archivos: al tocarla se abre el reproductor de esa playlist. `icono`: 'musica' o sin poner (carpeta).
// Opcionales en una obra: `reparto` (lista de [personaje, quién lo hace]) y `nota` (texto corto).

export const CARPETAS = [
  {
    id: 'musica',
    nombre: 'MÚSICA',
    archivos: [
      { nombre: 'Cancionero · Compilado FULL', tipo: 'pdf', ruta: 'archivos/musica/cancionero-compilado-full.pdf', detalle: '31 páginas' },
    ],
  },
  {
    id: 'playlist',
    nombre: 'PLAYLIST CANCIONERO SAN LUIS 27',
    icono: 'musica',
    playlist: 'PLXLSDWGvnOIQ',
    archivos: [],
  },
  {
    id: 'su-amor-no-se-cansa',
    nombre: 'SU AMOR NO SE CANSA',
    archivos: [
      { nombre: 'Su amor no se cansa · demo 1', tipo: 'audio', ruta: 'archivos/su-amor-no-se-cansa/su-amor-no-se-cansa-demo-1.mp3', detalle: '4:28 min · 11 MB' },
      { nombre: 'Su amor no se cansa · demo 1 sin voz', tipo: 'audio', ruta: 'archivos/su-amor-no-se-cansa/su-amor-no-se-cansa-demo-1-sin-voz.mp3', detalle: '4:28 min · 11 MB' },
    ],
  },
  {
    id: 'ese-amor-de-dios',
    nombre: 'ESE AMOR DE DIOS',
    archivos: [
      { nombre: 'Partitura · Ese amor de Dios', tipo: 'pdf', ruta: 'archivos/ese-amor-de-dios/ese-amor-de-dios.pdf', detalle: '3 páginas, con letra' },
    ],
  },
  {
    id: 'silla',
    nombre: 'SILLA - Obra de Teatro',
    archivos: [
      { nombre: 'Video Silla · San Luis 2026', tipo: 'video', ruta: 'archivos/silla/silla-san-luis-2026.mp4', detalle: '6:28 min · 73 MB, mejor con wifi' },
    ],
  },
  {
    id: 'carga-pesada',
    nombre: 'CARGA PESADA - Obra de Teatro',
    archivos: [
      { nombre: 'Video Carga pesada · San Luis 2026', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=gEngBmrNwZI', detalle: 'YouTube · 12:49 min' },
    ],
  },
  {
    id: 'puerta',
    nombre: 'PUERTA - Obra de Teatro',
    archivos: [
      { nombre: 'Guion Puerta 1', tipo: 'imagen', ruta: 'archivos/puerta/guion-puerta-1.jpeg' },
      { nombre: 'Guion Puerta 2', tipo: 'imagen', ruta: 'archivos/puerta/guion-puerta-2.jpeg' },
      { nombre: 'Video Puerta · ensayo 2026', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=NSM_WO2PK3M', detalle: 'YouTube · ensayo del 4/12/2025' },
    ],
  },
  {
    id: 'everything',
    nombre: 'EVERYTHING - Obra de Teatro',
    archivos: [
      { nombre: 'Video Everything (Lifehouse)', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=uFRYdGihOl4', detalle: 'YouTube · 5:53 min · el comienzo' },
      { nombre: 'Video Everything (TEBAH FREE)', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=hhfY-lkuTfU&t=260s', detalle: 'YouTube · 7:39 min · el final, desde el min 4:20' },
      { nombre: 'Audio Everything', tipo: 'audio', ruta: 'archivos/everything/everything.mp3', detalle: '6:08 min · 9 MB' },
    ],
    // Se muestra debajo de los archivos: [personaje, quién lo hace].
    reparto: [
      ['Chica', 'Ele'], ['Jesús', 'Fede Lee'], ['Diablo', 'Maxi'], ['Dinero', 'Denis'],
      ['Fiesta', 'Julian'], ['Moda', 'Cami Park'], ['Suicidio', 'Lucio'],
    ],
    nota: 'La idea: arrancar como el video de Lifehouse y terminar como el de TEBAH FREE, desde el min 4:20. Después de Suicidio, es Jesús quien va hacia la persona, no la persona hacia Jesús. Falta ver la vestimenta de cada uno y prepararla.',
  },
];

// Obras y actividades del viaje: sirven de filtro en la sección "Props".
export const USOS = [
  'Silla', 'Carga pesada', 'Puerta', 'Cadena de pecado', 'Everything', 'Dios es amor',
  'Alabanza y danza', 'Globos y pintura de caras', 'Juegos', 'Niños', 'Libro de colores', 'Cuatro Leyes',
  'Sonido', 'Electricidad', 'Botiquín', 'General',
];
