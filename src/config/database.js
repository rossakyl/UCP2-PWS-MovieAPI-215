// Konfigurasi modul koneksi PostgreSQL.
const { Pool } = require('pg');
require('dotenv').config();

// Deteksi mode koneksi (Cloud via DATABASE_URL atau Lokal via parameter terpisah)
const isProduction = process.env.DATABASE_URL ? true : false;

const pool = new Pool(
  isProduction
    ? {
        connectionString: process.env.DATABASE_URL,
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