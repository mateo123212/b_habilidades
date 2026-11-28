const r = require('express').Router();
const c = require('../controllers/habilidadController');
const { autenticar, autorizar } = require('../middlewares/auth');
r.get('/', c.listar);
r.get('/:id', c.detalle);
// C1: crear/modificar/eliminar solo para roles autenticados autorizados
r.post('/', autenticar, autorizar('usuario', 'admin'), c.crear);
r.put('/:id', autenticar, autorizar('usuario', 'admin'), c.actualizar);
r.delete('/:id', autenticar, autorizar('usuario', 'admin'), c.eliminar);
module.exports = r;
