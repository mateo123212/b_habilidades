
// Cliente de la API: agrega el token y traduce errores 400/401/403
const API_URL = 'https://bug-free-space-parakeet-5vpv4wpgg9763v64v-3000.app.github.dev/api';

const sesion = {
  get token() { return localStorage.getItem('token'); },
  get usuario() {
    try {
      return JSON.parse(localStorage.getItem('usuario'));
    } catch {
      return null;
    }
  },
  guardar(token, usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  },
  cerrar() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }
};

async function api(ruta, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (sesion.token) headers.Authorization = `Bearer ${sesion.token}`;

  let res;

  try {
    res = await fetch(API_URL + ruta, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor');
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && sesion.token) sesion.cerrar();

    const pref = {
      401: '401 · No autorizado: ',
      403: '403 · Prohibido: '
    }[res.status] || '';

    const err = new Error(
      pref + (data.error || 'Error') +
      (data.detalles ? ' — ' + data.detalles.join(', ') : '')
    );

    err.status = res.status;
    throw err;
  }

  return data;
}

function mostrar(msg, ok = false) {
  const m = document.getElementById('mensaje');
  if (m) {
    m.textContent = msg;
    m.className = ok ? 'ok' : '';
  }
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const CATEGORIAS = [
  'Tecnología',
  'Arte y diseño',
  'Idiomas',
  'Emprendimiento',
  'Oficios',
  'Educación',
  'Salud y bienestar',
  'Otra'
];

const puedeEditar = h => {
  const u = sesion.usuario;
  return u && (
    u.rol === 'admin' ||
    (h.autor?._id || h.autor) === u.id
  );
};

// Guarda el id al hacer clic en un enlace de detalle
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="detalle"]');
  if (!a) return;

  const m = a.getAttribute('href').match(/id=([^&]+)/);

  if (m) {
    try {
      sessionStorage.setItem('habId', m[1]);
    } catch {}
  }
});

const precioTxt = p => (p === undefined || p === null) ? 'Sin precio' : (Number(p) === 0 ? 'Gratis' : '$' + Number(p).toLocaleString('es-CO') + ' COP');
