const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const authMiddleware = require('../middleware/authMiddleware');
const { validateMovieData, validateUpdateMovieData } = require('../middleware/validate');

router.post('/', authMiddleware, validateMovieData, movieController.createMovie);
router.get('/', movieController.getAllMovies);
router.put('/:id', authMiddleware, validateUpdateMovieData, movieController.updateMovie);
router.delete('/:id', authMiddleware, movieController.deleteMovie);

module.exports = router;