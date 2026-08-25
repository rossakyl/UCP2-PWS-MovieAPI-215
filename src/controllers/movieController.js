// Controller penangan katalog data film (Admin & REST API Publik).
const pool = require('../config/database');

// Mengambil daftar film publik dengan fitur pagination dan filtering.
const getPublicMovies = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { genre, year, min_rating } = req.query;

    let baseQuery = `
      SELECT m.id, m.title, m.description, m.release_year, m.duration, m.rating, 
             m.director, m.language, m.country, m.budget, m.box_office, m.poster_url, m.created_at,
             json_build_object('id', g.id, 'name', g.name) AS genre
      FROM movies m
      JOIN genres g ON m.genre_id = g.id
    `;

    let countQuery = `SELECT COUNT(*) FROM movies m JOIN genres g ON m.genre_id = g.id`;
    
    let whereClauses = [];
    let queryParams = [];
    let paramIndex = 1;

    if (genre) {
      whereClauses.push(`g.name ILIKE $${paramIndex}`);
      queryParams.push(genre);
      paramIndex++;
    }

    if (year) {
      whereClauses.push(`m.release_year = $${paramIndex}`);
      queryParams.push(parseInt(year));
      paramIndex++;
    }

    if (min_rating) {
      whereClauses.push(`m.rating >= $${paramIndex}`);
      queryParams.push(parseFloat(min_rating));
      paramIndex++;
    }

    if (whereClauses.length > 0) {
      const whereSql = ' WHERE ' + whereClauses.join(' AND ');
      baseQuery += whereSql;
      countQuery += whereSql;
    }

    baseQuery += ` ORDER BY m.id DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    
    const countResult = await pool.query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].count);

    queryParams.push(limit, offset);
    const moviesResult = await pool.query(baseQuery, queryParams);

    res.json({
      success: true,
      message: 'Movies retrieved successfully',
      data: moviesResult.rows,
      pagination: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// Pencarian film berbasis query string (title, director, description).
const searchMovies = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: 'Search query is required' });
    }

    const query = `
      SELECT m.id, m.title, m.description, m.release_year, m.duration, m.rating, 
             m.director, m.language, m.country, m.budget, m.box_office, m.poster_url, m.created_at,
             json_build_object('id', g.id, 'name', g.name) AS genre
      FROM movies m
      JOIN genres g ON m.genre_id = g.id
      WHERE m.title ILIKE $1 OR m.director ILIKE $1 OR m.description ILIKE $1
      ORDER BY m.id DESC
    `;

    const result = await pool.query(query, [`%${q}%`]);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// Mengambil detail 1 film beserta objek genre.
const getMovieById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT m.id, m.title, m.description, m.release_year, m.duration, m.rating, 
             m.director, m.language, m.country, m.budget, m.box_office, m.poster_url, m.created_at,
             json_build_object('id', g.id, 'name', g.name) AS genre
      FROM movies m
      JOIN genres g ON m.genre_id = g.id
      WHERE m.id = $1
    `;

    const result = await pool.query(query, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Admin: Mengambil daftar film tanpa batasan API Key.
const getAdminMovies = async (req, res, next) => {
  try {
    const query = `
      SELECT m.*, g.name AS genre_name 
      FROM movies m 
      JOIN genres g ON m.genre_id = g.id 
      ORDER BY m.id DESC
    `;
    const result = await pool.query(query);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// Admin: Menambahkan film baru.
const createMovie = async (req, res, next) => {
  try {
    const { genre_id, title, description, release_year, duration, rating, director, language, country, budget, box_office, poster_url } = req.body;

    const query = `
      INSERT INTO movies (genre_id, title, description, release_year, duration, rating, director, language, country, budget, box_office, poster_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;

    const values = [genre_id, title, description, release_year, duration, rating, director, language, country, budget, box_office, poster_url];
    const result = await pool.query(query, values);

    res.status(201).json({ success: true, message: 'Movie created', data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Admin: Memperbarui data film.
const updateMovie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { genre_id, title, description, release_year, duration, rating, director, language, country, budget, box_office, poster_url } = req.body;

    const query = `
      UPDATE movies 
      SET genre_id = $1, title = $2, description = $3, release_year = $4, duration = $5, rating = $6, 
          director = $7, language = $8, country = $9, budget = $10, box_office = $11, poster_url = $12
      WHERE id = $13
      RETURNING *
    `;

    const values = [genre_id, title, description, release_year, duration, rating, director, language, country, budget, box_office, poster_url, id];
    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    res.json({ success: true, message: 'Movie updated', data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Admin: Menghapus data film.
const deleteMovie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM movies WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    res.json({ success: true, message: 'Movie deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicMovies,
  searchMovies,
  getMovieById,
  getAdminMovies,
  createMovie,
  updateMovie,
  deleteMovie
};