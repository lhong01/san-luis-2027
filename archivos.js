// Carpetas y archivos de la sección "Archivos".
// Para sumar algo: copiar el archivo dentro de archivos/<carpeta>/ y agregar una línea acá.
// tipo: 'pdf' | 'imagen' | 'audio' | 'video' | 'link'
// Una carpeta con `playlist` (el id que va después de "list=" en el link de YouTube) no lleva
// archivos: al tocarla se abre el reproductor de esa playlist. `icono`: 'musica' o sin poner (carpeta).
// Opcionales en una obra: `reparto` (lista de [personaje, quién lo hace]), `nota` (texto corto)
// y `textos` ({ titulo, detalle, lineas: lista de [coreano, español] }).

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
      { nombre: 'Lección de canto · 2ª frase', tipo: 'video', ruta: 'archivos/ese-amor-de-dios/leccion-segunda-frase.mp4', detalle: 'Para no confundirla con la 1ª · 5:07 min · 10 MB' },
      { nombre: 'Ese amor de Dios', tipo: 'audio', ruta: 'archivos/ese-amor-de-dios/ese-amor-de-dios.mp3', detalle: 'Para practicar · 3:38 min · 5 MB' },
      { nombre: 'Ese amor de Dios · Cholmin', tipo: 'audio', ruta: 'archivos/ese-amor-de-dios/ese-amor-de-dios-cholmin.mp3', detalle: 'Ojo con la 2ª frase: ver la nota de abajo · 3:41 min · 5 MB' },
    ],
    nota: 'Cómo la cantamos nosotros: en la 2ª frase (“Ese amor de Dios, siempre perdona”), “-mor” es La, como en la partitura y en la lección. En la grabación de Cholmin esa nota es La♯, medio tono más arriba: en esa parte, seguí la lección.',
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
      { nombre: 'Video editado · las 3 partes juntas', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=0ehF39lMHzM', detalle: 'YouTube · 5:35 min · esta es la versión que hacemos' },
      { nombre: '1° Intro · Lifehouse', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=uFRYdGihOl4', detalle: 'YouTube · original, 5:53 min · en el editado, de 0:00 a 1:33' },
      { nombre: '2° Medio · The Remnant Church', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=IpxrQl9xidA', detalle: 'YouTube · original, 5:45 min · en el editado, de 1:33 a 3:59' },
      { nombre: '3° Final · TEBAH FREE', tipo: 'link', ruta: 'https://www.youtube.com/watch?v=hhfY-lkuTfU&t=260s', detalle: 'YouTube · original, 7:39 min, abre en 4:20 · en el editado, de 3:59 al final' },
      { nombre: 'Audio Everything', tipo: 'audio', ruta: 'archivos/everything/everything.mp3', detalle: '6:08 min · 9 MB' },
    ],
    // Se muestra debajo de los archivos: [personaje, quién lo hace].
    reparto: [
      ['Chica', 'Ele'], ['Jesús', 'Fede Lee'], ['Diablo', 'Maxi'], ['Dinero', 'Denis'],
      ['Fiesta', 'Julian'], ['Moda', 'Cami Park'], ['Suicidio', 'Lucio'],
    ],
    nota: 'La obra junta 3 versiones: intro de Lifehouse, medio de The Remnant Church y final de TEBAH FREE. Después de Suicidio, es Jesús quien va hacia la persona, no la persona hacia Jesús. Falta ver la vestimenta de cada uno y prepararla.',
    // Se muestra al final de la carpeta: [coreano, español].
    textos: {
      titulo: 'Textos en pantalla',
      detalle: 'A modificar: estos son los del video de TEBAH FREE, como referencia. Los nuestros están pendientes del Pastor Park Jae Koo.',
      lineas: [
        ['내 사랑하는 딸아, 그동안 얼마나 괴로웠니 또 얼마나 외로웠니?', 'Mi hija amada, ¡cuánto sufriste todo este tiempo, y qué sola te sentiste!'],
        ['네가 나를 위해 울지 말고 너와 너희 자녀를 위해 울었으면 좋겠구나.', 'No llores por mí; quisiera que llores por vos y por tus hijos.'],
        ['나는 찢겨지기 위해 왔으니 괜찮단다', 'Yo vine para ser desgarrado; está bien.'],
        ['너에게 섬김을 받기 위해 온 것이 아니라 너를 내 사랑으로 감싸 안기 위해 왔고,', 'No vine para que me sirvas, sino para envolverte en mi amor,'],
        ['절망과 고통으로 죽어가는 너를 살려내기 위해 왔단다.', 'y para salvarte a vos, que te estabas muriendo de desesperación y dolor.'],
        ['그러나 담대하렴.', 'Pero tené valor.'],
        ['나는 태초부터 지금까지 너를 사랑하는 일을 한번도 포기한 적 없었던 너의 하나님이고,', 'Yo soy tu Dios, que desde el principio hasta hoy nunca dejó de amarte,'],
        ['너를 향한 내 영원한 사랑의 열정으로', 'y con la pasión de mi amor eterno por vos'],
        ['마침내 세상을 이겼다.', 'finalmente vencí al mundo.'],
      ],
    },
  },
  {
    id: 'libro-de-color',
    nombre: 'LIBRO DE COLOR',
    archivos: [
      { nombre: 'Manual del Libro sin palabras', tipo: 'pdf', ruta: 'archivos/libro-de-color/manual-libro-sin-palabras.pdf', detalle: '7 páginas · qué explicar en cada color' },
    ],
  },
];

// Obras y actividades del viaje: sirven de filtro en la sección "Props".
export const USOS = [
  'Silla', 'Carga pesada', 'Puerta', 'Cadena de pecado', 'Everything', 'Dios es amor',
  'Alabanza y danza', 'Globos y pintura de caras', 'Juegos', 'Niños', 'Libro de colores', 'Cuatro Leyes',
  'Sonido', 'Electricidad', 'Botiquín', 'General',
];
