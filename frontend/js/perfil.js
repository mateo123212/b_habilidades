if (!sesion.token) location.href = 'login.html';
(async () => {
  try {
    const u = await api('/auth/me');
    document.getElementById('perfil').innerHTML = `<h1>${esc(u.nombre)}</h1><p class="meta">${esc(u.email)} · rol: <span class="chip">${esc(u.rol)}</span> · desde ${new Date(u.creado).toLocaleDateString('es')}</p>`;
    const todas = await api('/habilidades');
    const mias = todas.filter(h => h.autor?._id === u.id);
    document.getElementById('mias').innerHTML = mias.length ? mias.map(h => `<article class="tarjeta"><h3>${esc(h.titulo)}</h3><a href="detalle.html?id=${h._id}">Ver</a> · <a href="formulario.html?id=${h._id}">Editar</a></article>`).join('') : '<p>Aún no has publicado habilidades.</p>';
    if (u.rol === 'admin') {
      document.getElementById('admin').hidden = false;
      const us = await api('/usuarios');
      document.getElementById('usuarios').innerHTML = us.map(x => `<tr><td>${esc(x.nombre)}</td><td>${esc(x.email)}</td><td><select data-id="${x._id}"><option ${x.rol === 'usuario' ? 'selected' : ''}>usuario</option><option ${x.rol === 'admin' ? 'selected' : ''}>admin</option></select></td></tr>`).join('');
      document.querySelectorAll('#usuarios select').forEach(s => s.onchange = async () => {
        try { await api(`/usuarios/${s.dataset.id}/rol`, { method: 'PATCH', body: { rol: s.value } }); mostrar('Rol actualizado', true); } catch (e) { mostrar(e.message); }
      });
    }
  } catch (e) { mostrar(e.message); if (e.status === 401) setTimeout(() => location.href = 'login.html', 1500); }
})();
