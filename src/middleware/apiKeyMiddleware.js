// Middleware validasi x-api-key untuk endpoint publik.
const pool = require('../config/database');

const apiKeyMiddleware = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  // Cek keberadaan API key pada request header.
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: 'API key is required'
    });
  }

  try {
    // Cari API key aktif di database.
    const query = 'SELECT * FROM api_keys WHERE api_key = $1 AND is_active = true';
    const result = await pool.query(query, [apiKey]);

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid API key'
      });
    }

    req.apiKey = result.rows[0];
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = apiKeyMiddleware;