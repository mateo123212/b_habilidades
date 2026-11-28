if (!sesion.usuario) location.href = 'login.html';
const form = document.getElementById('form'), id = new URLSearchParams(location.search).get('id');
CATEGORIAS.forEach(c => form.categoria.add(new Option(c, c)));
if (id) {
  document.getElementById('titulo-form').textContent = 'Editar habilidad';
  api('/habilidades/' + id).then(h => {
    if (!puedeEditar(h)) mostrar('403 · No puedes editar esta habilidad');
    ['titulo', 'descripcion', 'categoria', 'modalidad', 'contacto', 'precio'].forEach(k => form[k].value = h[k]);
  }).catch(e => mostrar(e.message));
}
form.onsubmit = async ev => {
  ev.preventDefault();
  if (!form.checkValidity()) { const inv = form.querySelector(':invalid'); mostrar(`Revisa el campo "${inv.closest('label').firstChild.textContent.trim()}": ${inv.validationMessage}`); return; }
  const body = Object.fromEntries(new FormData(form)); body.precio = Number(body.precio);
  try {
    const h = await api(id ? '/habilidades/' + id : '/habilidades', { method: id ? 'PUT' : 'POST', body });
    location.href = 'detalle.html?id=' + (h._id || id);
  } catch (e) { mostrar(e.message); }
};
