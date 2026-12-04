require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/database');

const app = express();

const allowedOrigins = [
  'http://localhost:3000',
  'https://frontend-tienda-nflb.vercel.app',
  'https://frontend-tienda-nflb-git-main-labum.vercel.app',
  'https://frontend-tienda-q3ju.vercel.app',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origen no permitido por CORS'));
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, app: 'Dulce Encanto API' });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/productos', require('./routes/productoRoutes'));
app.use('/api/carritos', require('./routes/carritoRoutes'));

app.use((err, req, res, next) => {
  res.status(err.status || 400).json({ message: err.message || 'Error en la solicitud.' });
});

const port = process.env.PORT || 3001;

db.query('SELECT 1')
  .then(() => console.log('MySQL conectado'))
  .catch((e) => console.error('MySQL:', e.message));

app.listen(port, () => {
  console.log(`API Dulce Encanto en http://localhost:${port}`);
});