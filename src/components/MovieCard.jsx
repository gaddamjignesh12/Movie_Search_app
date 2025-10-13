import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../App.css";

export default function MovieCard({ movie, apiKey }) {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailError, setDetailError] = useState("");

  const fetchDetails = async () => {
    if (details || loadingDetails) {
      setOpen(true);
      return;
    }
    setLoadingDetails(true);
    setDetailError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?i=${movie.imdbID}&plot=full&apikey=${apiKey}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setDetails(data);
        setOpen(true);
      } else {
        setDetailError(data.Error || "Could not fetch details.");
      }
    } catch (err) {
      console.error(err);
      setDetailError("Network error while fetching details.");
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleOpen = () => fetchDetails();

  return (
    <>
      <motion.article
        className="card"
        layout
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.25 }}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleOpen()}
      >
        <div className="poster-wrap">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder-portrait.png"}
            alt={movie.Title}
            className="poster"
          />
        </div>
        <div className="card-body">
          <h3 className="movie-title">{movie.Title}</h3>
          <p className="movie-meta">
            {movie.Year} • {movie.Type}
          </p>
        </div>
      </motion.article>

      {/* Details modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="modal"
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close">
                ✕
              </button>

              {loadingDetails && (
                <div className="modal-loading">
                  <div className="spinner small" />
                  <div>Loading details...</div>
                </div>
              )}

              {detailError && <div className="status error">{detailError}</div>}

              {details && (
                <div className="modal-content">
                  <div className="modal-left">
                    <img
                      src={details.Poster !== "N/A" ? details.Poster : "/placeholder-portrait.png"}
                      alt={details.Title}
                      className="modal-poster"
                    />
                  </div>
                  <div className="modal-right">
                    <h2>{details.Title} <span className="muted">({details.Year})</span></h2>
                    <p className="muted">{details.Genre} • {details.Runtime}</p>
                    <p className="plot">{details.Plot}</p>

                    <div className="detail-row">
                      <strong>Director:</strong> <span>{details.Director}</span>
                    </div>
                    <div className="detail-row">
                      <strong>Actors:</strong> <span>{details.Actors}</span>
                    </div>
                    <div className="detail-row">
                      <strong>IMDB Rating:</strong> <span>{details.imdbRating}</span>
                    </div>
                    <div className="detail-row">
                      <strong>Language:</strong> <span>{details.Language}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
