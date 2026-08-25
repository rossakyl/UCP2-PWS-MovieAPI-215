// Routing data film (Admin & REST API Publik).
const express = require('express');
const router = express.Router();
const { 
  getPublicMovies, 
  searchMovies, 
  getMovieById, 
  getAdminMovies, 
  createMovie, 
  updateMovie, 
  deleteMovie 
} = require('../controllers/movieController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const apiKeyMiddleware = require('../middleware/apiKeyMiddleware');

// Endpoint Publik Pihak Ketiga (Wajib Header x-api-key)
router.get('/movies/search', apiKeyMiddleware, searchMovies);
router.get('/movies', apiKeyMiddleware, getPublicMovies);
router.get('/movies/:id', apiKeyMiddleware, getMovieById);

// Endpoint Internal Admin (Wajib JWT & Role Admin)
router.get('/admin/movies', authMiddleware, roleMiddleware('admin'), getAdminMovies);
router.get('/admin/movies/:id', authMiddleware, roleMiddleware('admin'), getMovieById);
router.post('/admin/movies', authMiddleware, roleMiddleware('admin'), createMovie);
router.put('/admin/movies/:id', authMiddleware, roleMiddleware('admin'), updateMovie);
router.delete('/admin/movies/:id', authMiddleware, roleMiddleware('admin'), deleteMovie);

module.exports = router;