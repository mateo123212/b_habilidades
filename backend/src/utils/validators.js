const CATEGORIAS = ['Tecnología', 'Arte y diseño', 'Idiomas', 'Emprendimiento', 'Oficios', 'Educación', 'Salud y bienestar', 'Otra'];
const MODALIDADES = ['Presencial', 'Virtual', 'Mixta'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = v => (typeof v === 'string' ? v.trim() : '');

function validarRegistro(b) {
  const e = [];
  if (str(b.nombre).length < 2) e.push('El nombre debe tener al menos 2 caracteres');
  if (!EMAIL_RE.test(str(b.email))) e.push('Correo inválido');
  if (typeof b.password !== 'string' || b.password.length < 8) e.push('La contraseña debe tener al menos 8 caracteres');
  return e;
}
function validarHabilidad(b, parcial = false) {
  const e = [];
  const chk = (campo, ok, msg) => { if ((!parcial || b[campo] !== undefined) && !ok) e.push(msg); };
  chk('titulo', str(b.titulo).length >= 3 && str(b.titulo).length <= 80, 'El título debe tener entre 3 y 80 caracteres');
  chk('descripcion', str(b.descripcion).length >= 10, 'La descripción debe tener al menos 10 caracteres');
  chk('categoria', CATEGORIAS.includes(b.categoria), 'Categoría inválida');
  chk('modalidad', MODALIDADES.includes(b.modalidad), 'Modalidad inválida');
  chk('contacto', str(b.contacto).length >= 3, 'El contacto es obligatorio');
  chk('precio', b.precio !== '' && b.precio !== null && Number.isFinite(Number(b.precio)) && Number(b.precio) >= 0, 'El precio debe ser un número mayor o igual a 0');
  chk('precio', b.precio !== '' && b.precio !== null && Number.isFinite(Number(b.precio)) && Number(b.precio) >= 0, 'El precio debe ser un número mayor o igual a 0');
  return e;
}
module.exports = { validarRegistro, validarHabilidad, CATEGORIAS, MODALIDADES };
