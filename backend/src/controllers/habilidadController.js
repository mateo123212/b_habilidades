const Habilidad = require('../models/Habilidad');
const { validarHabilidad } = require('../utils/validators');
const CAMPOS = ['titulo', 'descripcion', 'categoria', 'modalidad', 'contacto', 'precio'];
const pick = b => Object.fromEntries(CAMPOS.filter(k => b[k] !== undefined).map(k => [k, b[k]]));

// C2: solo la autora o un admin pueden modificar/eliminar
const puedeEditar = (h, user) => user.rol === 'admin' || String(h.autor._id || h.autor) === user.id;

// A1 (público, con filtros ?categoria=&q=&mias=1)
exports.listar = async (req, res, next) => {
  try {
    const f = {};
    if (req.query.categoria) f.categoria = req.query.categoria;
    if (req.query.q) f.titulo = { $regex: String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const items = await Habilidad.find(f).populate('autor', 'nombre').sort({ createdAt: -1 });
    res.json(items);
  } catch (e) { next(e); }
};
// A2
exports.detalle = async (req, res, next) => {
  try {
    const h = await Habilidad.findById(req.params.id).populate('autor', 'nombre');
    if (!h) return res.status(404).json({ error: 'Habilidad no encontrada' });
    res.json(h);
  } catch (e) { next(e); }
};
// A3
exports.crear = async (req, res, next) => {
  try {
    const errores = validarHabilidad(req.body);
    if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });
    const h = await Habilidad.create({ ...pick(req.body), autor: req.user.id });
    res.status(201).json(h);
  } catch (e) { next(e); }
};
// A4
exports.actualizar = async (req, res, next) => {
  try {
    const h = await Habilidad.findById(req.params.id);
    if (!h) return res.status(404).json({ error: 'Habilidad no encontrada' });
    if (!puedeEditar(h, req.user)) return res.status(403).json({ error: 'Solo la autora o un administrador puede modificarla' });
    const errores = validarHabilidad(req.body, true);
    if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });
    Object.assign(h, pick(req.body));
    await h.save();
    res.json(h);
  } catch (e) { next(e); }
};
// A5
exports.eliminar = async (req, res, next) => {
  try {
    const h = await Habilidad.findById(req.params.id);
    if (!h) return res.status(404).json({ error: 'Habilidad no encontrada' });
    if (!puedeEditar(h, req.user)) return res.status(403).json({ error: 'Solo la autora o un administrador puede eliminarla' });
    await h.deleteOne();
    res.status(204).end();
  } catch (e) { next(e); }
};
