
const express = require('express');
const cors = require('cors');

const app = express();

const corsOptions = {
  origin: [
    'https://ubiquitous-cod-9q7qw659j5w2pp4p-5500.app.github.dev'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/habilidades', require('./routes/habilidades.routes'));
app.use('/api/usuarios', require('./routes/users.routes'));

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use(require('./middlewares/errores'));

module.exports = app;
