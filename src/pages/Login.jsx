// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return alert("Enter a username");
    const user = { username };
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/");
  };

  return (
    <div className="page login-page">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Welcome to DarkFlix</h2>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
        <input type="password" placeholder="Password (any)" />
        <button className="btn" type="submit">Sign In</button>
        <p className="muted">For demo purposes this is a mock login (no server).</p>
      </form>
    </div>
  );
};

export default Login;
