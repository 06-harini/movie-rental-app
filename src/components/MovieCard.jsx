// src/components/MovieCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoriteContext";

const MovieCard = ({ movie, onAdd }) => {
  const { toggleFavorite, favorites } = useFavorites();
  const isFav = favorites.some((f) => f.imdbID === movie.imdbID);

  const poster = movie?.Poster && movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png";
  const rating = movie?.imdbRating && movie.imdbRating !== "N/A" ? movie.imdbRating : null;

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="poster-link">
        <img src={poster} alt={movie.Title} className="poster" />
      </Link>

      <div className="movie-info">
        <div className="title-row">
          <div className="title">{movie.Title}</div>
          <button className={`fav-btn ${isFav ? "fav" : ""}`} onClick={() => toggleFavorite(movie)} aria-label="favorite">
            {isFav ? "♥" : "♡"}
          </button>
        </div>

        <div className="meta">{movie.Year} • {movie.Type} {rating ? `• ⭐ ${rating}` : ""}</div>

        <div className="actions">
          <button className="btn" onClick={() => onAdd(movie)}>Quick Rent</button>
          <Link to={`/movie/${movie.imdbID}`} className="btn outline">Details</Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
