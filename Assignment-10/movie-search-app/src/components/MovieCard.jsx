function MovieCard({
  movie,
  setSelectedMovie,
  toggleFavorite,
  isFavorite,
}) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/300x450?text=No+Poster";

  return (
    <div className="movie-card">
      <div className="poster-container">
        <img src={poster} alt={movie.Title} />

        <button
          className="favorite-icon"
          onClick={() => toggleFavorite(movie)}
          aria-label="Add to favorites"
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>{movie.Year}</span>
          <span>{movie.Type}</span>
        </div>

        <button
          className="details-btn"
          onClick={() => setSelectedMovie(movie)}
        >
          View Details →
        </button>
      </div>
    </div>
  );
}

export default MovieCard;