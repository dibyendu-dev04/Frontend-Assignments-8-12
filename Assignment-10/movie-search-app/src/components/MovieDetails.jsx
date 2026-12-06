import { useEffect, useState } from "react";

function MovieDetails({ movie, apiKey, close }) {
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function getDetails() {
      try {
        const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}&plot=full`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Unable to load movie details.");
        }

        const data = await response.json();

        if (ignore) return;

        if (data.Response === "True") {
          setDetails(data);
        } else {
          setError(data.Error || "Unable to load movie details.");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      }
    }

    getDetails();

    return () => {
      ignore = true;
    };
  }, [movie.imdbID, apiKey]);

  if (error) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <button className="close-btn" onClick={close}>
            ✕
          </button>
          <h3>{error}</h3>
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <p>Loading movie details... 🎬</p>
        </div>
      </div>
    );
  }

  const poster =
    details.Poster && details.Poster !== "N/A"
      ? details.Poster
      : "https://placehold.co/300x450?text=No+Poster";

  return (
    <div className="modal-overlay" onClick={close}>
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-btn" onClick={close}>
          ✕
        </button>

        <div className="details-content">
          <img src={poster} alt={details.Title} />

          <div className="details-text">
            <h2>{details.Title}</h2>

            <div className="rating">
              ⭐ IMDb Rating: {details.imdbRating}/10
            </div>

            <p><strong>Year:</strong> {details.Year}</p>
            <p><strong>Genre:</strong> {details.Genre}</p>
            <p><strong>Director:</strong> {details.Director}</p>
            <p><strong>Actors:</strong> {details.Actors}</p>
            <p><strong>Plot:</strong> {details.Plot}</p>

            <h3>Ratings</h3>

            {details.Ratings && details.Ratings.length > 0 ? (
              details.Ratings.map((rating) => (
                <div
                  className="rating-item"
                  key={rating.Source}
                >
                  ⭐ {rating.Source}: {rating.Value}
                </div>
              ))
            ) : (
              <p>No ratings available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;