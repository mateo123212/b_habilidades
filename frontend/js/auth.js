const form = document.getElementById('form'), registro = form.hasAttribute('data-registro');
form.onsubmit = async ev => {
  ev.preventDefault();
  if (!form.checkValidity()) { const inv = form.querySelector(':invalid'); mostrar(`Revisa "${inv.closest('label').firstChild.textContent.trim()}": ${inv.validationMessage}`); return; }
  try {
    const { token, usuario } = await api(registro ? '/auth/register' : '/auth/login', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
    sesion.guardar(token, usuario); location.href = 'index.html';
  } catch (e) { mostrar(e.message); }
};
