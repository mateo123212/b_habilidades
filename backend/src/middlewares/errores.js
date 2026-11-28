module.exports = (err, req, res, next) => {
  console.error(err);
  if (err.name === 'CastError') return res.status(400).json({ error: 'Identificador inválido' });
  if (err.name === 'ValidationError') return res.status(400).json({ error: 'Datos inválidos', detalles: Object.values(err.errors).map(e => e.message) });
  if (err.code === 11000) return res.status(409).json({ error: 'El correo ya está registrado' });
  res.status(500).json({ error: 'Error interno del servidor' });
};
