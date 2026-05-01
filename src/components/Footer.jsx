// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} DarkFlix • Demo app • OMDB</div>
      <div className="footer-right">Built with ❤️ & React</div>
    </footer>
  );
};

export default Footer;
