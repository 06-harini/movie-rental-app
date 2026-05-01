// src/pages/Watchlist.jsx
import React from "react";
import { useFavorites } from "../context/FavoriteContext";
import { useCart } from "../context/CartContext";
import MovieCard from "../components/MovieCard";

const Watchlist = () => {
  const { watchlist } = useFavorites();
  const { addToCart } = useCart();

  return (
    <div className="page">
      <h2>Your Watchlist</h2>
      {watchlist.length === 0 ? (
        <p className="muted">Your watchlist is empty.</p>
      ) : (
        <div className="grid">
          {watchlist.map(m => <MovieCard key={m.imdbID} movie={m} onAdd={(m) => { addToCart(m); alert(`${m.Title} added to cart.`); }} />)}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
