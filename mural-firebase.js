// Mural de oración en Firestore. Colección `mural`, un documento por motivo:
//
//   mural/{id}  { texto, autor?, dias, creado, oran }
//     texto   string, 1 a 500 caracteres
//     autor   id de persona (colección personas). Si el motivo es anónimo, el campo NO existe.
//     dias    1, 3 o 7. El motivo vence en creado + dias; la app deja de mostrarlo, no se borra solo.
//     creado  hora del servidor (serverTimestamp)
//     oran    { idPersona: true } quiénes tocaron "Oro por este motivo". El contador es la cantidad
//             de claves: así cada persona cuenta una sola vez y tocar de nuevo lo deshace. Cada toque
//             cambia una sola clave del mapa, así que varios a la vez no se pisan.
//
// F es el módulo firebase-firestore ya cargado y db la base: sirve igual en otra app.

export function crearMuralFirebase(F, db) {
  const col = F.collection(db, 'mural');
  const ref = (id) => F.doc(db, 'mural', id);

  return {
    onMural(cb, onError) {
      return F.onSnapshot(col,
        (snap) => cb(snap.docs.map((d) => normalizar(d.id, d.data({ serverTimestamps: 'estimate' })))),
        onError);
    },

    // Devuelve el id enseguida (para recordar en el celular que lo publicó) y la promesa de guardado.
    publicarMotivo({ texto, dias, autor }) {
      const nuevo = F.doc(col);
      const datos = { texto, dias, creado: F.serverTimestamp(), oran: {} };
      if (autor) datos.autor = autor;
      return { id: nuevo.id, listo: F.setDoc(nuevo, datos) };
    },

    orar(id, persona, valor) {
      return F.updateDoc(ref(id), new F.FieldPath('oran', persona), valor ? true : F.deleteField());
    },

    borrarMotivo(id) {
      return F.deleteDoc(ref(id));
    },
  };
}

function normalizar(id, d) {
  return {
    id,
    texto: d.texto || '',
    autor: d.autor || null,
    dias: d.dias || 1,
    creado: d.creado && typeof d.creado.toMillis === 'function' ? d.creado.toMillis() : Date.now(),
    oran: Object.keys(d.oran || {}),
  };
}
