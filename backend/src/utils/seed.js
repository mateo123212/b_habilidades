// Crea el primer administrador, una usuaria de prueba y habilidades de ejemplo
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Habilidad = require('../models/Habilidad');
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const upsert = async (nombre, email, pass, rol) => {
    let u = await User.findOne({ email });
    if (!u) u = await User.create({ nombre, email, password: await bcrypt.hash(pass, 10), rol });
    return u;
  };
  const admin = await upsert('Administradora', process.env.ADMIN_EMAIL || 'admin@banco.com', process.env.ADMIN_PASSWORD || 'Admin123*', 'admin');
  const maria = await upsert('María López', 'maria@banco.com', 'Usuario123*', 'usuario');
  if (!(await Habilidad.countDocuments())) {
    await Habilidad.insertMany([
      { titulo: 'Programación web básica', descripcion: 'Enseño HTML, CSS y JavaScript desde cero para jóvenes que quieren entrar al mundo tech.', categoria: 'Tecnología', modalidad: 'Virtual', contacto: '3001112233', precio: 50000, autor: maria._id },
      { titulo: 'Costura y confección', descripcion: 'Taller de costura para emprender con prendas propias. Incluye patronaje básico.', categoria: 'Oficios', modalidad: 'Presencial', contacto: '3004445566', precio: 40000, autor: maria._id },
      { titulo: 'Plan de negocio para emprendedoras', descripcion: 'Acompañamiento para estructurar tu idea de negocio, costos y precios.', categoria: 'Emprendimiento', modalidad: 'Mixta', contacto: '3002223344', precio: 60000, autor: admin._id }
    ]);
  }
  console.log('Semilla lista: admin y usuaria de prueba creadas');
  await mongoose.disconnect();
})().catch(e => { console.error(e); process.exit(1); });
