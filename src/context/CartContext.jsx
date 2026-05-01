// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (movie, rentType = "per-view", days = 1, price = 3.99) => {
    setCart((prev) => {
      const exists = prev.find((m) => m.imdbID === movie.imdbID);
      if (exists) {
        return prev.map((m) =>
          m.imdbID === movie.imdbID ? { ...m, rentType, days, price } : m
        );
      }
      return [...prev, { ...movie, rentType, days, price }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((m) => m.imdbID !== id));
  const clearCart = () => setCart([]);
  const updateItem = (id, updates) =>
    setCart((prev) => prev.map((m) => (m.imdbID === id ? { ...m, ...updates } : m)));

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, updateItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
