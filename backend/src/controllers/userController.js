const User = require('../models/User');
exports.listar = async (req, res, next) => {
  try { res.json(await User.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
};
exports.cambiarRol = async (req, res, next) => {
  try {
    if (!['usuario', 'admin'].includes(req.body.rol)) return res.status(400).json({ error: 'Rol inválido' });
    const u = await User.findByIdAndUpdate(req.params.id, { rol: req.body.rol }, { new: true });
    if (!u) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(u);
  } catch (e) { next(e); }
};
