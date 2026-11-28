require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
if (!process.env.JWT_SECRET) { console.error('Falta JWT_SECRET en .env'); process.exit(1); }
connectDB().then(() => {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`API en http://localhost:${port}`));
}).catch(err => { console.error('No se pudo conectar a MongoDB', err.message); process.exit(1); });
