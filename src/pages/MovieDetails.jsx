// src/pages/MovieDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchMovieDetails, fetchMovies } from "../api/Api";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoriteContext";

const MovieDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWatchlist, toggleFavorite, favorites, watchlist } = useFavorites();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rentType, setRentType] = useState("per-view");
  const [days, setDays] = useState(1);
  const [price, setPrice] = useState(3.99);
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const d = await fetchMovieDetails(id);
      setMovie(d);
      setLoading(false);

      // Similar by first listed genre (best-effort)
      if (d?.Genre) {
        const primary = d.Genre.split(",")[0];
        const { Search } = await fetchMovies(primary, 1);
        if (Search) {
          const sims = await Promise.all(Search.slice(0, 6).map(s => fetchMovieDetails(s.imdbID)));
          setSimilar(sims.filter(Boolean).filter(s => s.imdbID !== id));
        }
      }
    };
    load();
  }, [id]);

  useEffect(() => {
    const base = 3.99;
    setPrice(rentType === "per-view" ? base : +(base * days).toFixed(2));
  }, [rentType, days]);

  if (loading) return <div className="page">Loading...</div>;
  if (!movie) return <div className="page">Movie not found.</div>;

  const inFav = favorites.some(f => f.imdbID === movie.imdbID);
  const inWatch = watchlist.some(w => w.imdbID === movie.imdbID);

  const handleAdd = () => {
    addToCart({ imdbID: movie.imdbID, Title: movie.Title, Poster: movie.Poster }, rentType, days, price);
    alert(`${movie.Title} added to cart.`);
  };

  return (
    <div className="page detail-page">
      <div className="detail-grid">
        <div className="detail-poster">
          <img src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"} alt={movie.Title} />
          <div className="poster-actions">
            <button className="btn small" onClick={() => toggleFavorite(movie)}>{inFav ? "Unfavorite" : "Favorite"}</button>
            <button className="btn small outline" onClick={() => toggleWatchlist(movie)}>{inWatch ? "Remove Watchlist" : "Add Watchlist"}</button>
          </div>
        </div>

        <div className="detail-info">
          <h2>{movie.Title} <span className="muted">({movie.Year})</span></h2>
          <div className="sub">{movie.Genre} • {movie.Runtime} • {movie.Rated}</div>
          <div className="meta-row">
            <div><strong>Director:</strong> {movie.Director}</div>
            <div><strong>Actors:</strong> {movie.Actors}</div>
            <div><strong>Language:</strong> {movie.Language}</div>
            <div><strong>IMDB Rating:</strong> {movie.imdbRating} ({movie.imdbVotes} votes)</div>
          </div>

          <p className="plot">{movie.Plot}</p>
          <div className="extra">
            <div><strong>Released:</strong> {movie.Released}</div>
            <div><strong>Awards:</strong> {movie.Awards}</div>
            <div><strong>BoxOffice:</strong> {movie.BoxOffice}</div>
          </div>

          <div className="rent-controls">
            <div className="rent-type">
              <label><input type="radio" checked={rentType === "per-view"} onChange={() => setRentType("per-view")} /> Per-view</label>
              <label><input type="radio" checked={rentType === "per-day"} onChange={() => setRentType("per-day")} /> Per-day</label>
            </div>

            {rentType === "per-day" && (
              <div className="days"><label>Days: <input type="number" min="1" value={days} onChange={(e) => setDays(Number(e.target.value || 1))} /></label></div>
            )}

            <div className="price">Price: <strong>₹{(price * 82).toFixed(0)}</strong></div>

            <div className="actions">
              <button className="btn large" onClick={handleAdd}>Add to Cart</button>
              <Link to="/" className="btn outline">Back</Link>
            </div>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="similar-section">
          <h3>Similar Movies</h3>
          <div className="grid small">
            {similar.map(s => (
              <Link to={`/movie/${s.imdbID}`} key={s.imdbID} className="sim-card">
                <img src={s.Poster !== "N/A" ? s.Poster : "/placeholder.png"} alt={s.Title} />
                <div className="sim-title">{s.Title} <span className="muted">({s.Year})</span></div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;
