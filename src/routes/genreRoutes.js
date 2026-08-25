// Routing pengelolaan master genre oleh admin.
const express = require('express');
const router = express.Router();
const { getGenres, createGenre, updateGenre, deleteGenre } = require('../controllers/genreController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware, roleMiddleware('admin'));

router.get('/', getGenres);
router.post('/', createGenre);
router.put('/:id', updateGenre);
router.delete('/:id', deleteGenre);

module.exports = router;