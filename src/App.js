// src/App.jsx
import React from "react";
import AppRoutes from "./pages/router";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="app">
      <NavBar />
      <main className="main-container">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default App;
