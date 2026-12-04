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