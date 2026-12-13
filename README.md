# Tracker · Esperanza en San Luis 2027

Página para que el equipo misionero registre la oración diaria (10 minutos), el QT y la llegada a los ensayos de los miércoles, con rankings para motivarse.

Es una página estática (sin build): HTML, CSS y JavaScript. Los datos viven en Firebase Firestore.

## Cómo la usa cada participante

1. Abre el link y elige su nombre. El celular lo recuerda.
2. **Hoy:** toca "Oré 10 minutos" y "Hice el QT". Si se olvidó un día, lo marca en la lista de la semana.
3. **Miércoles de ensayo:** toca "Fichar llegada" al llegar. La hora la pone el servidor.
4. **Ranking** y **Planilla** muestran cómo va todo el grupo. Desde la Planilla, tocando un nombre, se puede marcar a otra persona.
5. **Archivos:** carpetas con material del viaje (cancionero, guiones). Los PDF y las imágenes se ven dentro de la página. La carpeta con nota musical es una playlist de YouTube: reproductor arriba y la lista de canciones abajo, para elegir cuál escuchar.
6. **Props:** lista de lo que hace falta para las obras y actividades. Cualquiera puede agregar, editar, eliminar o marcar como listo, y filtrar por obra o actividad.
7. **Mural:** mural de oración. Cualquiera publica un motivo, con su nombre o anónimo, por 1 día, 3 días o 1 semana. Los demás tocan "Oro por este motivo 🙏" para avisar que oran por él. Ver la sección "Mural de oración".

## Sumar archivos

Copiar el archivo en `archivos/<carpeta>/` y agregarlo a la lista de `archivos.js` (ahí también están las obras y actividades que sirven de filtro en Props). Después, commit y push. El repositorio es público: cualquiera con el link puede ver lo que se suba.

**Playlist de YouTube:** una carpeta con `playlist: '<id>'` (lo que va después de `list=` en el link) y `icono: 'musica'`, sin archivos. La lista de canciones se lee de YouTube cada vez que se abre, así que si se suman canciones a la playlist, aparecen solas sin tocar nada. Solo suena con esa pantalla abierta: YouTube corta el sonido si se sale de la app o se bloquea el celular (escuchar en segundo plano es de YouTube Premium). Los videos de la playlist tienen que permitir que se los inserte en otras páginas; si alguno no lo permite, en la app aparece un error para ese video.

## Publicar cambios de código

Los celulares guardan copias de la página. Cada vez que se cambie el código, subir el número de versión `?v=` en `index.html` (CSS y `app.js`) y en los `import` de los `.js`, para que todos reciban la versión nueva. GitHub Pages además guarda copia hasta 10 minutos.

## Reglas del conteo

| Qué | Regla |
|---|---|
| Oración y QT | Todos los días, desde el 11/11/2026. Se pueden marcar días pasados. |
| A tiempo | Fichar hasta las 19:30 (inclusive) |
| Tarde | Fichar después de las 19:30. Mientras no fiche, después de las 19:30 figura "sin fichar" |
| Ausente | No fichar en todo el miércoles |
| Fichaje | Solo el mismo día, desde las 18:00. No se puede fichar un día pasado. |
| Racha | Días (o ensayos) seguidos cumpliendo. El día de hoy no corta la racha hasta que termina. |
| Ranking general | Promedio del % cumplido en oración, QT y llegada a tiempo. A cada uno se lo mide desde su fecha de ingreso. |

## Ajustes (solo el 총무)

Abrir el link agregando `#ajustes` al final (por ejemplo `https://lhong01.github.io/<repo>/#ajustes`). Desde ese momento, ese celular muestra la pestaña **Ajustes**:

- **QT de la semana:** cargar el pasaje de cada día (de lunes a sábado; los domingos no llevan). Aparece en la pantalla de todos. Escrito como "Oseas 13:1-16", se toca y se lee en NVI dentro de la app (página de YouVersion embebida; `biblia.js` interpreta el pasaje). Si el formato no se entiende, abre una búsqueda en Bible Gateway.
- **Participantes:** agregar (uno por línea), renombrar, desactivar o cambiar desde cuándo le cuenta a cada uno.
- **Mural de oración:** ver todos los motivos, también los vencidos, y borrar cualquiera.
- **Ensayos:** quitar un miércoles sin ensayo (por ejemplo el 23/12 o el 30/12) o agregar uno extra. Cambiar la hora límite, la hora desde la que se puede fichar y la fecha de inicio.

## Configurar Firebase (una sola vez)

1. En [console.firebase.google.com](https://console.firebase.google.com), crear un proyecto. Google Analytics no hace falta.
2. **Agregar app web** (ícono `</>`) y copiar el bloque `firebaseConfig` dentro de `config.js`.
3. **Firestore Database → Crear base de datos**, en la región `southamerica-east1`.
4. **Firestore → Reglas:** pegar el contenido de `firestore.rules` y publicar.
5. **Authentication → Comenzar → Sign-in method → Anónimo → Habilitar.**
6. **Authentication → Configuración → Dominios autorizados:** agregar `lhong01.github.io`.

## Probar en la computadora

Sin datos de Firebase en `config.js`, la página entra en **modo prueba**: participantes ficticios y datos guardados solo en ese navegador.

```
cd tracker
npx --yes http-server -p 8000 -c-1
```

(`python -m http.server` en Windows puede servir el CSS con un tipo incorrecto y la página se ve sin estilos.)

Abrir `http://localhost:8000`. En modo prueba se puede simular la hora: `http://localhost:8000/?ahora=2026-11-25T19:45`.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Página |
| `styles.css` | Estilos (claro y oscuro automático) |
| `app.js` | Pantallas y acciones |
| `logic.js` | Fechas en hora argentina, estados de llegada, rachas y rankings |
| `store-firebase.js` | Lectura y escritura en Firestore, en vivo |
| `store-local.js` | Modo prueba |
| `archivos.js` | Lista de carpetas y archivos, y de obras y actividades (filtros de Props) |
| `visor.js` | Lector de PDF, imágenes, audio y video, y reproductor de la playlist de YouTube |
| `mural.js` | Mural de oración: pantalla, formulario, acciones y tarjeta de Ajustes |
| `mural-firebase.js` | Mural de oración: lectura y escritura en Firestore |
| `archivos/` | Los archivos en sí |
| `config.js` | Datos públicos del proyecto de Firebase |
| `firestore.rules` | Reglas de seguridad de Firestore |

Datos en Firestore:

```
config/general   inicio, horaLimite, aperturaFichaje, ensayos[], pasajes{fecha: texto}
props/{id}       nombre, cantidad, nota, encargado (id de persona), usos[], listo
personas/{id}    nombre, activo, desde, oracion{fecha: true}, qt{fecha: true}, llegadas{fecha: hora del servidor}
mural/{id}       texto, autor? (id de persona; no existe si es anónimo), dias (1|3|7), creado (hora del servidor), oran{idPersona: true}
```

Los nombres de los participantes viven en Firestore, no en este repositorio.

## Mural de oración

Un mural donde cualquiera del grupo publica un motivo de oración y los demás avisan que están orando por él.

**Cómo funciona**

- **Publicar:** el motivo, de hasta 500 caracteres. Se elige si sale **con el nombre** (el que la persona eligió en la app) o **anónimo**, y **cuánto dura**: 1 día, 3 días o 1 semana. Cuando vence, deja de verse en el mural.
- **"Oro por este motivo 🙏":** al lado, la cantidad de personas que lo tocaron. Cuenta una vez por persona (la elegida en ese celular) y tocar de nuevo lo deshace.
- **Orden:** lo más nuevo arriba. Cada tarjeta muestra el motivo, el nombre o "Anónimo", cuándo se publicó, cuánto le queda y el botón con su contador.
- **Borrar:** quien lo publicó lo puede borrar desde ese mismo celular. El celular guarda los ids de lo que publicó (`localStorage`, clave `tracker-mural-mios`), así que también funciona con los anónimos. Desde Ajustes se borra cualquiera, también los vencidos, que siguen en la base hasta que alguien los borra.

**Datos:** colección `mural`, un documento por motivo.

| Campo | Qué es |
|---|---|
| `texto` | El motivo, de 1 a 500 caracteres |
| `autor` | Id del participante (colección `personas`). **Si es anónimo, el campo no existe**: el nombre no se guarda en ningún lado |
| `dias` | 1, 3 o 7. Vence en `creado` + `dias` |
| `creado` | Hora del servidor (`serverTimestamp`) |
| `oran` | `{ idPersona: true }`, quiénes tocaron el botón. El contador es la cantidad de claves |

**Por qué un mapa y no un número:** cada toque agrega o saca una sola clave del mapa (`updateDoc` sobre `oran.<id>`). Así cada persona cuenta una sola vez, tocar de nuevo deshace, y si varios tocan a la vez no se pisan, porque cada uno cambia una clave distinta. Un número suelto con `increment()` no sabría quién ya tocó.

**Reglas (`firestore.rules`, `match /mural/{id}`):**
- Al crear, solo esos campos; texto de 1 a 500; `dias` 1, 3 o 7; `creado` igual a la hora del servidor; `oran` vacío; y si hay `autor`, que exista en `personas`.
- Al actualizar, solo puede cambiar `oran`, de a una clave por vez y con valor `true`. Hasta 200 personas por motivo.
- Leer y borrar: cualquiera desde la página, como en Props. Que solo el autor vea "Borrar" lo decide la app, no las reglas.

**Pasarlo a otra app (la del CNB):** `mural.js` no depende del resto del tracker. Recibe todo en `iniciarMural({ store, esc, ahora, yo, nombreDe, render, avisar, ejecutar, confirmarDosVeces, confirmando })` y expone `vistaMural()`, `cardAjustesMural()`, `accionesMural` (los `data-accion="mural-…"`) y `alEscribirMural()`. `mural-firebase.js` solo necesita el módulo de Firestore y la base: `crearMuralFirebase(F, db)`. En otra app hay que copiar el bloque `match /mural/{id}` de las reglas (cambiando `personas` por la colección de miembros de esa app) y los estilos de la sección "Mural de oración" de `styles.css`.

