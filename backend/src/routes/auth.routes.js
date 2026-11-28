const r = require('express').Router();
const c = require('../controllers/authController');
const { autenticar } = require('../middlewares/auth');
r.post('/register', c.registrar);
r.post('/login', c.login);
r.get('/me', autenticar, c.perfil);
r.post('/logout', autenticar, c.logout);
module.exports = r;
