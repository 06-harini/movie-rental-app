// src/pages/Favorites.jsx
import React from "react";
import { useFavorites } from "../context/FavoriteContext";
import { useCart } from "../context/CartContext";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const { favorites } = useFavorites();
  const { addToCart } = useCart();

  return (
    <div className="page">
      <h2>Your Favorites</h2>
      {favorites.length === 0 ? (
        <p className="muted">You haven't favorited any movies yet.</p>
      ) : (
        <div className="grid">
          {favorites.map(m => <MovieCard key={m.imdbID} movie={m} onAdd={(m) => { addToCart(m); alert(`${m.Title} added to cart.`); }} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;
