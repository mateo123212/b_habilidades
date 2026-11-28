const id = new URLSearchParams(location.search).get('id') || sessionStorage.getItem('habId');
(async () => {
  if (!id) { mostrar('Falta el id de la habilidad. Vuelve a la lista y haz clic en "Ver detalle".'); return; }
  try {
    const h = await api('/habilidades/' + id);
    document.getElementById('detalle').innerHTML = `<span class="chip">${esc(h.categoria)}</span><h1>${esc(h.titulo)}</h1>
      <p class="meta">${esc(h.modalidad)} · por ${esc(h.autor?.nombre)} · ${new Date(h.createdAt).toLocaleDateString('es')}</p>
      <p><strong>Precio:</strong> ${precioTxt(h.precio)}</p>
      <p>${esc(h.descripcion)}</p><p><strong>Contacto:</strong> ${esc(h.contacto)}</p>
      ${puedeEditar(h) ? `<div class="acciones"><a class="btn sec" href="formulario.html?id=${h._id}">Editar</a><button class="btn peligro" id="borrar">Eliminar</button></div>` : ''}`;
    const b = document.getElementById('borrar');
    if (b) b.onclick = async () => {
      if (!confirm('¿Eliminar esta habilidad?')) return;
      try { await api('/habilidades/' + id, { method: 'DELETE' }); location.href = 'index.html'; } catch (e) { mostrar(e.message); }
    };
  } catch (e) { mostrar(e.message); }
})();