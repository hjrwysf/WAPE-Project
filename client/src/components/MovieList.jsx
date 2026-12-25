
import MovieCard from './MovieCard';
import './MovieList.css';

function MovieList({ movies, user, onEdit, onDelete }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie._id || movie.id}
          movie={movie}
          title={movie.title}
          year={movie.year}
          rating={movie.rating}
          poster={movie.poster}
          genre={movie.genre}
          description={movie.description}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MovieList;
