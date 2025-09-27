import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "YOUR_OMDB_API_KEY"; // replace with your key

  const searchMovies = async () => {
    if (!query.trim()) {
      setError("Please enter a movie name!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError("No movies found!");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center text-center py-16 px-4 bg-gradient-to-b from-gray-800 to-gray-900">
        <h1 className="text-4xl md:text-5xl font-extrabold text-red-500 drop-shadow mb-4">
          🎬 Movie Search App
        </h1>
        <p className="text-gray-300 max-w-2xl mb-8">
          Discover information about your favorite movies instantly.  
          Search by title and explore details such as release year, type,  
          and poster — powered by the OMDb API.
        </p>

        {/* Search Bar */}
        <div className="flex gap-2 w-full max-w-lg">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a movie title..."
            className="px-4 py-3 rounded-lg text-black flex-1 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            onClick={searchMovies}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
          >
            Search
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-yellow-400 text-lg mt-6">Loading...</p>
      )}

      {/* Error */}
      {error && <p className="text-center text-red-400 mt-6">{error}</p>}

      {/* Movies Grid */}
      <div className="flex-1 container mx-auto px-6 mt-10">
        {movies.length > 0 && (
          <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">
            Search Results
          </h2>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300"
                }
                alt={movie.Title}
                className="w-full h-72 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-red-400 mb-1">
                  {movie.Title}
                </h3>
                <p className="text-sm text-gray-400">
                  {movie.Year} • {movie.Type}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6 mt-12">
        © {new Date().getFullYear()} Movie Search App | Built with React & OMDb API
      </footer>
    </div>
  );
}

export default App;
