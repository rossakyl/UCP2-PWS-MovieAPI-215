// Controller untuk mengelola API Key pihak ketiga.
const pool = require('../config/database');
const generateApiKey = require('../utils/generateApiKey');

// Membuat API Key baru untuk user terautentikasi.
const createApiKey = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Key name is required' });
    }

    const newKey = generateApiKey();
    const result = await pool.query(
      'INSERT INTO api_keys (user_id, name, api_key) VALUES ($1, $2, $3) RETURNING id, name, api_key, is_active, created_at',
      [req.user.id, name, newKey]
    );

    res.status(201).json({
      success: true,
      message: 'API key created',
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

// Mengambil daftar API Key milik user.
const getApiKeys = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, name, api_key, is_active, created_at FROM api_keys WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// Menghapus/mencabut API Key milik user.
const deleteApiKey = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM api_keys WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'API key not found' });
    }

    res.json({ success: true, message: 'API key deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createApiKey, getApiKeys, deleteApiKey };