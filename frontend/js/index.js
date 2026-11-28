const sel = document.getElementById('categoria');
CATEGORIAS.forEach(c => sel.add(new Option(c, c)));
if (sesion.usuario) { const c = document.getElementById('cta'); c.textContent = 'Ofrecer una habilidad'; c.href = 'formulario.html'; }
function tarjeta(h) {
  return `<article class="tarjeta"><span class="chip">${esc(h.categoria)}</span><h3>${esc(h.titulo)}</h3>
  <p class="meta">${esc(h.modalidad)} · por ${esc(h.autor?.nombre || '—')} · <strong>${precioTxt(h.precio)}</strong></p><p>${esc(h.descripcion.slice(0, 120))}${h.descripcion.length > 120 ? '…' : ''}</p>
  <a href="detalle.html?id=${h._id}">Ver detalle →</a></article>`;
}
async function cargar() {
  const p = new URLSearchParams(); if (sel.value) p.set('categoria', sel.value); const q = document.getElementById('q').value.trim(); if (q) p.set('q', q);
  try { const items = await api('/habilidades?' + p); mostrar(''); document.getElementById('lista').innerHTML = items.length ? items.map(tarjeta).join('') : '<p>No hay habilidades todavía.</p>'; }
  catch (e) { mostrar(e.message); }
}
let t; document.getElementById('q').oninput = () => { clearTimeout(t); t = setTimeout(cargar, 300); }; sel.onchange = cargar; cargar();
