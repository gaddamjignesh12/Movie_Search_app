import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 
  const API_KEY = process.env.REACT_APP_OMDB_API_KEY || 48921708;

  const qRef = useRef(null);

  const searchMovies = async (fromEnter = false) => {
    // if triggered by button or Enter — same behavior
    if (!query.trim()) {
      setError("Please enter a movie name!");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError(data.Error || "No movies found!");
      }
    } catch (err) {
      console.error(err);
      setMovies([]);
      setError("Something went wrong. Check your network or API key.");
    } finally {
      setLoading(false);
      if (fromEnter && qRef.current) qRef.current.blur();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchMovies(true);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setMovies([]);
    setError("");
  };

  return (
    <div className="app-root">
      {/* Header / Hero */}
      <motion.header
        className="hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="hero-inner">
          <h1 className="hero-title">🎬 CineFinder</h1>
          <p className="hero-sub">
            Search movies instantly — posters, year, type & full details. Powered by OMDb.
          </p>

          <div className="search-wrap">
            <div className="search-box">
              <input
                ref={qRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search for a movie, e.g. The Matrix"
                aria-label="Search movies"
                className="search-input"
              />
              <button
                className="btn-search"
                onClick={() => searchMovies()}
                aria-label="Search"
              >
                Search
              </button>
            </div>

            <div className="search-actions">
              <button className="btn-clear" onClick={clearSearch} aria-label="Clear">
                Clear
              </button>
            </div>
          </div>

          <div className="meta-note">
            Tip: Press <kbd>Enter</kbd> to search — results show below.
          </div>
        </div>
      </motion.header>

      {/* Status */}
      <main className="container">
        <AnimatePresence>
          {loading && (
            <motion.div
              className="loading-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="spinner" aria-hidden="true" />
              <div className="loading-text">Searching movies...</div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && !loading && (
          <motion.div
            className="status error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        {!loading && !error && movies.length === 0 && (
          <motion.div
            className="status hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Try searching for a movie above — popular examples: <strong>Inception</strong>,{" "}
            <strong>Interstellar</strong>, <strong>Spider-Man</strong>
          </motion.div>
        )}

        {/* Movies Grid */}
        <section className="grid-wrap">
          <AnimatePresence>
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} apiKey={API_KEY} />
            ))}
          </AnimatePresence>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} CineFinder • Built with React, Framer Motion & OMDb API
      </footer>
    </div>
  );
}

export default App;
