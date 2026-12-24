const Movie = require('../models/movie');

exports.createMovie = async (req, res) => {
  console.log('REQ BODY:', JSON.stringify(req.body, null, 2));
  try {
    const movie = new Movie({
      ...req.body,
      user: req.user._id,
    });
    const savedMovie = await movie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'movie not found' });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'forbidden: not the owner' });
    }

    const { user, ...safeBody } = req.body;

    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      safeBody,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'movie not found' });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'forbidden: not the owner' });
    }

    await movie.deleteOne();
    res.status(200).json({ message: 'movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};