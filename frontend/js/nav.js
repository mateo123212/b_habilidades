// C3: menú según sesión y rol
(function () {
  const u = sesion.usuario, nav = document.getElementById('nav');
  if (!u) { nav.innerHTML = '<a href="index.html">Habilidades</a><a href="login.html">Iniciar sesión</a><a class="btn" href="registro.html">Registrarse</a>'; return; }
  nav.innerHTML = `<a href="index.html">Habilidades</a><a href="formulario.html">Ofrecer habilidad</a><a href="perfil.html">Mi perfil</a>
    <span class="chip">${esc(u.rol)}</span><button id="salir">Cerrar sesión</button>`;
  document.getElementById('salir').onclick = async () => { try { await api('/auth/logout', { method: 'POST' }); } catch {} sesion.cerrar(); location.href = 'index.html'; };
})();
