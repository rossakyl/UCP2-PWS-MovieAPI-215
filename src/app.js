// Aplikasi utama Express.js Server.
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const apiKeyRoutes = require('./routes/apiKeyRoutes');
const genreRoutes = require('./routes/genreRoutes');
const movieRoutes = require('./routes/movieRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

// Middleware Global
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menyajikan file statis dari direktori public
app.use(express.static(path.join(__dirname, '../public')));

// Registrasi Route API
app.use('/api/auth', authRoutes);
app.use('/api/keys', apiKeyRoutes);
app.use('/api/admin/genres', genreRoutes);
app.use('/api', movieRoutes);

// Penanganan Error Terpusat
app.use(errorMiddleware);

// Menjalankan Server secara Lokal
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server MovieData API berjalan pada port ${PORT}`);
  });
}

module.exports = app;