// Konfigurasi modul koneksi PostgreSQL.
const { Pool } = require('pg');
require('dotenv').config();

// Deteksi mode koneksi menggunakan POSTGRES_URL (sesuai Vercel) atau DATABASE_URL
const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
const isProduction = connectionString ? true : false;

const pool = new Pool(
  isProduction
    ? {
        connectionString: connectionString,
        ssl: { rejectUnauthorized: false }
      }
    : {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME || 'moviedata_db',
        ssl: false // Matikan SSL saat berjalan di lokal
      }
);

module.exports = pool;