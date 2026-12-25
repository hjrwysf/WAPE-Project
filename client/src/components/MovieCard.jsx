import './MovieCard.css';

function MovieCard(props) {
  const isOwner =
  props.user &&
  props.movie?.owner &&
  (props.movie.owner._id === props.user.id ||
    props.movie.owner._id === props.user._id ||
    props.movie.owner === props.user.id ||
    props.movie.owner === props.user._id);

     
  return (
    <div className="movie-card">
      <img
        src={props.poster}
        alt={props.title}
        className="movie-poster"
      />

      <div className="movie-info">
        <h2>{props.title}</h2>
        <p>Year: {props.year}</p>
        <p>Rating: ⭐ {props.rating}</p>
        <p>Genre: {props.genre}</p>
        <p>{props.description}</p>

        {isOwner && (
          <div className="movie-actions">
            <button onClick={() => props.onEdit(props.movie)}>
              Edit
            </button>

            <button onClick={() => props.onDelete(props.movie._id)}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieCard;