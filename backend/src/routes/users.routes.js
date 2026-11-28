const r = require('express').Router();
const c = require('../controllers/userController');
const { autenticar, autorizar } = require('../middlewares/auth');
r.use(autenticar, autorizar('admin'));
r.get('/', c.listar);
r.patch('/:id/rol', c.cambiarRol);
module.exports = r;
