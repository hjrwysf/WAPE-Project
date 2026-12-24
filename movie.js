const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    director: { type: String, required: true, trim: true },
    releaseYear: { type: Number, required: true },
    genre: { type: String, trim: true, default: '' },
    rating: { type: Number, min: 0, max: 10 },
    description: { type: String, trim: true, default: '' },
    posterUrl: { type: String, trim: true, default: '' },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Movie', movieSchema);