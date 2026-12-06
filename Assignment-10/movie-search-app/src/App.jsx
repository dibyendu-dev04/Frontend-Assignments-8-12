import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";

// PASTE YOUR ACTUAL OMDb API KEY HERE
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Save favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Fetch movies
  useEffect(() => {
    if (showFavorites || !debouncedSearch) return;

    let cancelled = false;

    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        // API URL
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
          debouncedSearch
        )}&page=${page}`;

        console.log("API URL:", url);

        const response = await fetch(url);
        const data = await response.json();

        console.log("OMDb Response:", data);

        if (cancelled) return;

        if (data.Response === "True") {
          setMovies(data.Search || []);
          setTotalResults(Number(data.totalResults) || 0);
          setError("");
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error || "Movie not found.");
        }
      } catch (err) {
        if (!cancelled) {
          setMovies([]);
          setTotalResults(0);
          setError(
            "Could not connect to OMDb API. Check your internet connection."
          );
          console.error(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchMovies();

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, page, showFavorites]);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function toggleFavorite(movie) {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (exists) {
        return currentFavorites.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...currentFavorites, movie];
    });
  }

  const displayedMovies = showFavorites ? favorites : movies;

  return (
    <div className="app">
      <header>
        <div className="logo">
          🎬 Movie<span>Finder</span>
        </div>

        <button
          className="favorites-btn"
          onClick={() => {
            setShowFavorites((current) => !current);
            setSelectedMovie(null);
          }}
        >
          {showFavorites
            ? "🔍 Search Movies"
            : `❤️ Favorites (${favorites.length})`}
        </button>
      </header>

      <section className="hero">
        <h1>
          {showFavorites
            ? "My Favorite Movies ❤️"
            : "Find Your Favorite Movie 🍿"}
        </h1>

        {!showFavorites && (
          <SearchBar
            search={search}
            onSearchChange={handleSearchChange}
          />
        )}
      </section>

      <main>
        <h2>
          {showFavorites ? "❤️ My Favorites" : "🎥 Search Results"}
        </h2>

        {loading && (
          <div className="loader">🎬 Loading movies...</div>
        )}

        {!loading && error && !showFavorites && (
          <div className="empty">
            <h3>⚠️ {error}</h3>
          </div>
        )}

        {!loading &&
          !error &&
          !showFavorites &&
          debouncedSearch &&
          movies.length === 0 && (
            <div className="empty">
              <h3>No movies found.</h3>
            </div>
          )}

        {!loading &&
          showFavorites &&
          favorites.length === 0 && (
            <div className="empty">
              <h3>No favorite movies yet ❤️</h3>
            </div>
          )}

        {!loading && !error && displayedMovies.length > 0 && (
          <div className="movie-grid">
            {displayedMovies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                setSelectedMovie={setSelectedMovie}
                toggleFavorite={toggleFavorite}
                isFavorite={favorites.some(
                  (item) => item.imdbID === movie.imdbID
                )}
              />
            ))}
          </div>
        )}

        {!showFavorites &&
          !loading &&
          !error &&
          totalResults > 10 && (
            <Pagination
              page={page}
              setPage={setPage}
              totalResults={totalResults}
            />
          )}
      </main>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          apiKey={API_KEY}
          close={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;