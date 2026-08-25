// Controller CRUD Genre (Khusus Admin).
const pool = require('../config/database');

// Menampilkan daftar seluruh genre.
const getGenres = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM genres ORDER BY name ASC');
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// Menambahkan data genre baru.
const createGenre = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Genre name is required' });
    }

    const result = await pool.query(
      'INSERT INTO genres (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    res.status(201).json({ success: true, message: 'Genre created', data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Memperbarui data genre.
const updateGenre = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const result = await pool.query(
      'UPDATE genres SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }

    res.json({ success: true, message: 'Genre updated', data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Menghapus genre.
const deleteGenre = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM genres WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }

    res.json({ success: true, message: 'Genre deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGenres, createGenre, updateGenre, deleteGenre };