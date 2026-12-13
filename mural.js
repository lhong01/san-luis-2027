// Mural de oración: cualquiera publica un motivo (con su nombre o anónimo, por 1, 3 o 7 días)
// y los demás avisan que oran por él con el botón "Oro por este motivo 🙏".
//
// Módulo aparte para poder pasarlo después a la app del CNB. No sabe nada del resto del tracker:
// recibe todo lo que necesita en iniciarMural(). Los datos en Firestore los maneja mural-firebase.js
// (en modo prueba, store-local.js). Modelo de datos y reglas: README.md, sección "Mural de oración".

export const LIMITE_TEXTO = 500;
export const DURACIONES = [[1, '1 día'], [3, '3 días'], [7, '1 semana']];
const DIA = 86400000;
const CLAVE_MIOS = 'tracker-mural-mios'; // ids de los motivos publicados desde este celular

let C = null; // contexto que pasa la app
const M = {
  motivos: null,   // [{ id, texto, autor: id de persona | null, dias, creado: ms, oran: [ids de persona] }]
  error: null,
  form: null,      // { texto, anonimo, dias } mientras se escribe un motivo
};

// ctx: { store, esc, ahora, yo: () => id, nombreDe: (id) => nombre, render, avisar, ejecutar, confirmarDosVeces, confirmando: () => clave }
export function iniciarMural(ctx) {
  C = ctx;
  C.store.onMural(
    (lista) => { M.motivos = lista; M.error = null; C.render(); },
    (e) => {
      M.error = String(e?.code || '').includes('permission-denied')
        ? 'Falta publicar las reglas nuevas de Firestore para esta sección.' : String(e?.message || e);
      C.render();
    },
  );
}

// ---------- Lógica ----------

export const vence = (m) => m.creado + m.dias * DIA;
const vigentes = (ahoraMs) => (M.motivos || []).filter((m) => vence(m) > ahoraMs).sort((a, b) => b.creado - a.creado);

function mios() {
  try { return new Set(JSON.parse(localStorage.getItem(CLAVE_MIOS) || '[]')); } catch { return new Set(); }
}
function guardarMio(id) {
  const s = mios();
  s.add(id);
  // Solo se guardan los que siguen en la base, para que la lista no crezca para siempre.
  const existentes = new Set((M.motivos || []).map((m) => m.id));
  const lista = [...s].filter((x) => x === id || existentes.has(x));
  try { localStorage.setItem(CLAVE_MIOS, JSON.stringify(lista)); } catch { /* sin almacenamiento */ }
}

const TZ = 'America/Argentina/Buenos_Aires';
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const fmtHora = new Intl.DateTimeFormat('es-AR', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false });
const fmtFecha = new Intl.DateTimeFormat('es-AR', { timeZone: TZ, day: 'numeric', month: 'numeric' });

function cuando(ms, ahoraMs) {
  const min = Math.floor((ahoraMs - ms) / 60000);
  if (min < 1) return 'recién';
  if (min < 60) return `hace ${min} min`;
  const dia = fmtDia.format(ms);
  if (dia === fmtDia.format(ahoraMs)) return `hoy ${fmtHora.format(ms)}`;
  if (dia === fmtDia.format(ahoraMs - DIA)) return `ayer ${fmtHora.format(ms)}`;
  return `${fmtFecha.format(ms)} ${fmtHora.format(ms)}`;
}

function cuantoQueda(ms) {
  if (ms <= 0) return 'vencido';
  // Redondeado a la hora: uno de 3 días recién publicado dice "3 días", no "2 días y 23 h".
  const horas = Math.round(ms / 3600000);
  if (horas >= 48) return `vence en ${Math.round(ms / DIA)} días`;
  if (horas >= 24) return horas > 24 ? `vence en 1 día y ${horas - 24} h` : 'vence en 1 día';
  if (horas >= 1) return `vence en ${horas} h`;
  return `vence en ${Math.max(1, Math.ceil(ms / 60000))} min`;
}

// ---------- Vistas ----------

export function vistaMural() {
  const { esc } = C;
  const titulo = '<h1 class="titulo-vista">Mural de oración</h1>';
  if (M.error) {
    return `${titulo}<section class="card"><h2>Todavía no está habilitado</h2><p class="muted">${esc(M.error)}</p></section>`;
  }
  if (!M.motivos) return `${titulo}<p class="cargando">Cargando…</p>`;

  const ahoraMs = C.ahora();
  const yo = C.yo();
  const propios = mios();
  const lista = vigentes(ahoraMs).map((m) => {
    const oro = m.oran.includes(yo);
    const n = m.oran.length;
    const conf = C.confirmando() === `mural:${m.id}`;
    return `<li class="motivo${oro ? ' orando' : ''}">
      <p class="motivo-texto">${esc(m.texto)}</p>
      <p class="motivo-meta"><b>${m.autor ? esc(C.nombreDe(m.autor) || '—') : 'Anónimo'}</b>
        · ${cuando(m.creado, ahoraMs)} · ${cuantoQueda(vence(m) - ahoraMs)}</p>
      <div class="motivo-pie">
        <button class="orar" data-accion="mural-orar" data-id="${m.id}" aria-pressed="${oro}"
          aria-label="Oro por este motivo. ${n === 1 ? '1 persona ora' : `${n} personas oran`} por él.">
          <span>Oro por este motivo 🙏</span><span class="orar-n">${n}</span></button>
        ${propios.has(m.id) ? `<button class="link peligro" data-accion="mural-borrar" data-id="${m.id}">${conf ? '¿Seguro? Tocá de nuevo' : 'Borrar'}</button>` : ''}
      </div></li>`;
  }).join('');

  return `${titulo}
    <p class="explica">Compartí un motivo y avisá cuando estés orando por el de otro.</p>
    ${M.form ? formMotivo() : '<button class="btn" data-accion="mural-nuevo">+ Publicar un motivo</button>'}
    <ul class="mural">${lista || '<li class="vacio">Todavía no hay motivos. Publicá el primero.</li>'}</ul>`;
}

function formMotivo() {
  const { esc } = C;
  const f = M.form;
  const nombre = C.nombreDe(C.yo());
  const opcion = (accion, valor, activo, texto) =>
    `<button type="button" role="radio" data-accion="${accion}" data-v="${valor}" aria-checked="${activo}">${texto}</button>`;
  return `<section class="card form-mural">
    <h2>Nuevo motivo</h2>
    <label>Motivo<textarea data-mural="texto" rows="4" maxlength="${LIMITE_TEXTO}" placeholder="¿Por qué querés que oremos?">${esc(f.texto)}</textarea></label>
    <p class="contador" id="mural-contador">${f.texto.length}/${LIMITE_TEXTO}</p>
    <p class="etiqueta">¿Cómo sale?</p>
    <div class="segmentos dos" role="radiogroup" aria-label="Cómo sale">
      ${opcion('mural-anonimo', '0', !f.anonimo, `Con mi nombre${nombre ? ` (${esc(nombre)})` : ''}`)}
      ${opcion('mural-anonimo', '1', f.anonimo, 'Anónimo')}</div>
    ${f.anonimo ? '<p class="nota">Tu nombre no se guarda en ningún lado. Solo este celular recuerda que lo publicaste, para que puedas borrarlo.</p>' : ''}
    <p class="etiqueta">¿Cuánto dura?</p>
    <div class="segmentos tres" role="radiogroup" aria-label="Cuánto dura">
      ${DURACIONES.map(([d, t]) => opcion('mural-dias', d, f.dias === d, t)).join('')}</div>
    <div class="fila"><button class="btn" data-accion="mural-publicar">Publicar</button>
      <button class="btn sec" data-accion="mural-cancelar">Cancelar</button></div>
  </section>`;
}

// Tarjeta para la pestaña Ajustes: ver y borrar cualquier motivo, también los vencidos.
export function cardAjustesMural() {
  const { esc } = C;
  if (M.error || !M.motivos) return '';
  const ahoraMs = C.ahora();
  const todos = [...M.motivos].sort((a, b) => b.creado - a.creado);
  const vencidos = todos.filter((m) => vence(m) <= ahoraMs);
  const confV = C.confirmando() === 'mural:vencidos';
  return `<section class="card">
    <h2>Mural de oración</h2>
    <p class="nota">Desde acá se puede borrar cualquier motivo. Los vencidos ya no se ven en el mural.</p>
    <ul class="adm-mural">${todos.map((m) => {
      const conf = C.confirmando() === `mural:${m.id}`;
      const v = vence(m) <= ahoraMs;
      return `<li class="${v ? 'vencido' : ''}"><div><span class="adm-mural-texto">${esc(m.texto)}</span>
        <small>${m.autor ? esc(C.nombreDe(m.autor) || '—') : 'Anónimo'} · ${cuando(m.creado, ahoraMs)} · ${cuantoQueda(vence(m) - ahoraMs)} · 🙏 ${m.oran.length}</small></div>
        <button class="link peligro" data-accion="mural-borrar" data-id="${m.id}">${conf ? '¿Seguro?' : 'Borrar'}</button></li>`;
    }).join('') || '<li class="vacio">No hay motivos.</li>'}</ul>
    ${vencidos.length ? `<button class="btn sec" data-accion="mural-borrar-vencidos">${confV ? '¿Seguro? Tocá de nuevo' : `Borrar ${vencidos.length === 1 ? 'el vencido' : `los ${vencidos.length} vencidos`}`}</button>` : ''}
  </section>`;
}

// ---------- Acciones (data-accion="mural-…") ----------

export const accionesMural = {
  'mural-nuevo'() { M.form = { texto: '', anonimo: false, dias: 3 }; C.render(); },
  'mural-cancelar'() { document.activeElement?.blur(); M.form = null; C.render(); },
  'mural-anonimo'(d) { document.activeElement?.blur(); M.form.anonimo = d.v === '1'; C.render(); },
  'mural-dias'(d) { document.activeElement?.blur(); M.form.dias = Number(d.v); C.render(); },
  'mural-publicar'() {
    const f = M.form;
    const texto = f.texto.trim();
    if (!texto) { C.avisar('Escribí el motivo.', 'error'); return; }
    if (texto.length > LIMITE_TEXTO) { C.avisar(`El motivo puede tener hasta ${LIMITE_TEXTO} caracteres.`, 'error'); return; }
    const yo = C.yo();
    if (!f.anonimo && !yo) { C.avisar('Elegí tu nombre antes de publicar.', 'error'); return; }
    document.activeElement?.blur();
    const { id, listo } = C.store.publicarMotivo({ texto, dias: f.dias, autor: f.anonimo ? null : yo });
    guardarMio(id);
    M.form = null;
    C.ejecutar(listo, 'Motivo publicado.');
    C.render();
  },
  'mural-orar'(d) {
    const yo = C.yo();
    const m = M.motivos?.find((x) => x.id === d.id);
    if (!m || !yo) return;
    C.ejecutar(C.store.orar(m.id, yo, !m.oran.includes(yo)));
  },
  'mural-borrar'(d) {
    C.confirmarDosVeces(`mural:${d.id}`, () => C.ejecutar(C.store.borrarMotivo(d.id), 'Motivo borrado.'));
  },
  'mural-borrar-vencidos'() {
    const ahoraMs = C.ahora();
    const ids = (M.motivos || []).filter((m) => vence(m) <= ahoraMs).map((m) => m.id);
    C.confirmarDosVeces('mural:vencidos', () =>
      C.ejecutar(Promise.all(ids.map((id) => C.store.borrarMotivo(id))), `${ids.length === 1 ? 'Borrado' : `Borrados: ${ids.length}`}.`));
  },
};

// Lo que se escribe en el formulario se guarda sin redibujar (para no perder el foco).
export function alEscribirMural(el) {
  if (el.dataset.mural !== 'texto' || !M.form) return false;
  M.form.texto = el.value;
  const c = document.getElementById('mural-contador');
  if (c) c.textContent = `${el.value.length}/${LIMITE_TEXTO}`;
  return true;
}
