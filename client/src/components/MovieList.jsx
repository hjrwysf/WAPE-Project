import MovieCard from './MovieCard'
import './MovieList.css'

function MovieList({ movies, currentUser, onEdit, onDelete }) {
  const userId = currentUser?.id || currentUser?._id

  return (
    <div className="movie-list">
      {movies.map((movie) => {
        const ownerId = movie.owner?._id || movie.owner
        const isOwner = Boolean(userId) && String(ownerId) === String(userId)

        return (
          <MovieCard
            key={movie._id || movie.id}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
            poster={movie.poster}
            genre={movie.genre}
            description={movie.description}
            isOwner={isOwner}
            onEdit={() => onEdit(movie)}
            onDelete={() => onDelete(movie)}
          />
        )
      })}
    </div>
  )
}

export default MovieList