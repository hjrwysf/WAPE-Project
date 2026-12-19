import { useState } from 'react';

function MovieForm({ initialMovie = {}, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: initialMovie.title || '',
    genre: initialMovie.genre || '',
    rating: initialMovie.rating ?? '',
    year: initialMovie.year || '',
    duration: initialMovie.duration || '',
    description: initialMovie.description || '',
    poster: initialMovie.poster || '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...formData,
      rating: Number(formData.rating),
      year: Number(formData.year),
      duration: Number(formData.duration),
    });
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>{initialMovie._id || initialMovie.id ? 'Edit Movie' : 'Add Movie'}</h2>

      <label>Title</label>
      <input name="title" value={formData.title}
        onChange={handleChange} required />

      <label>Genre</label>
      <input name="genre" value={formData.genre}
        onChange={handleChange} required />

      <label>Rating</label>
      <input name="rating" type="number" min="0" max="10"
        step="0.1" value={formData.rating}
        onChange={handleChange} required />

      <label>Year</label>
      <input name="year" type="number" value={formData.year}
        onChange={handleChange} required />

      <label>Duration (minutes)</label>
      <input name="duration" type="number" min="1"
        value={formData.duration} onChange={handleChange} required />

      <label>Description</label>
      <textarea name="description" value={formData.description}
        onChange={handleChange} required />

      <label>Poster URL</label>
      <input name="poster" type="url" value={formData.poster}
        onChange={handleChange} required />

      <button type="submit">Save Movie</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default MovieForm;