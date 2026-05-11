export default function MovieCard({ movie, onBook }) {
  return (
    <article className="card movie-card">
      <div className="poster-wrap">
        <img src={movie.poster} alt={movie.name} />
      </div>
      <h4 className="movie-name">{movie.name}</h4>
      <p className="movie-meta">
        {movie.language} | {movie.district}
      </p>
      <p className="movie-rating">UA {movie.rating}/10</p>
      <p className="movie-description">{movie.description}</p>
      <button className="primary-btn card-btn" type="button" onClick={() => onBook(movie)}>
        Book Tickets
      </button>
    </article>
  );
}
