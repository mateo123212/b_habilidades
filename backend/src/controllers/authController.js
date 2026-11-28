const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validarRegistro } = require('../utils/validators');

const firmar = u => jwt.sign({ id: u._id, rol: u.rol, nombre: u.nombre }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '2h' });
const publico = u => ({ id: u._id, nombre: u.nombre, email: u.email, rol: u.rol, creado: u.createdAt });

// B1
exports.registrar = async (req, res, next) => {
  try {
    const errores = validarRegistro(req.body);
    if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });
    const { nombre, email, password } = req.body;
    if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ error: 'El correo ya está registrado' });
    const user = await User.create({ nombre, email, password: await bcrypt.hash(password, 10) }); // rol siempre "usuario"
    res.status(201).json({ token: firmar(user), usuario: publico(user) });
  } catch (e) { next(e); }
};
// B2
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: 'Credenciales incorrectas' });
    res.json({ token: firmar(user), usuario: publico(user) });
  } catch (e) { next(e); }
};
// B3
exports.perfil = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(publico(user));
  } catch (e) { next(e); }
};
// B4: JWT es sin estado; el cliente elimina el token
exports.logout = (req, res) => res.json({ mensaje: 'Sesión cerrada' });
