const { Pool } = require('pg');
require('dotenv').config(); // Mengambil data dari file .env

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Tes koneksi ke database
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Gagal terhubung ke database:', err.stack);
  }
  console.log('Koneksi ke PostgreSQL Berhasil!');
  release();
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};