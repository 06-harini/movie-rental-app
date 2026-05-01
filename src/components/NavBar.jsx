// src/components/NavBar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoriteContext";

const NavBar = () => {
  const { cart } = useCart();
  const { favorites, watchlist } = useFavorites();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">DarkFlix</Link>
        <span className="tagline">rent. stream. repeat.</span>
      </div>

      <div className="nav-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/favorites" className="nav-link">♥ {favorites.length}</Link>
        <Link to="/watchlist" className="nav-link">⏱ {watchlist.length}</Link>
        <Link to="/cart" className="nav-link">Cart ({cart.length})</Link>
        {user ? (
          <div className="user-block">
            <span className="user-name">{user.username}</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn small">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
