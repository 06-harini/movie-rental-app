// src/pages/Cart.jsx
import React, { useMemo } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, clearCart, updateItem } = useCart();
  const navigate = useNavigate();

  const subtotal = useMemo(() => cart.reduce((s, it) => s + (it.price || 0), 0), [cart]);

  const handleCheckout = () => {
    alert(`Payment simulated: ₹${(subtotal * 82).toFixed(0)}. Thank you!`);
    clearCart();
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="page cart-page">
        <h2>Your cart is empty</h2>
        <p>Search for movies and add them to your cart.</p>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.imdbID}>
            <img src={item.Poster !== "N/A" ? item.Poster : "/placeholder.png"} alt={item.Title} />
            <div className="ci-info">
              <div className="ci-title">{item.Title}</div>
              <div className="ci-meta">{item.rentType} • {item.days} day(s)</div>

              <div className="ci-controls">
                <label>Days:
                  <input
                    type="number"
                    min="1"
                    value={item.days}
                    onChange={(e) => updateItem(item.imdbID, { days: Number(e.target.value || 1), price: item.rentType === "per-day" ? (3.99 * Number(e.target.value || 1)) : 3.99 })}
                  />
                </label>
                <button className="btn small" onClick={() => removeFromCart(item.imdbID)}>Remove</button>
              </div>
            </div>

            <div className="ci-price">₹{(item.price * 82).toFixed(0)}</div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div>Subtotal: <strong>₹{(subtotal * 82).toFixed(0)}</strong></div>
        <div className="cart-actions">
          <button className="btn outline" onClick={() => navigate("/")}>Keep Browsing</button>
          <button className="btn" onClick={handleCheckout}>Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
