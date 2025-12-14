/**
 * Login.jsx - User Login Form
 *
 * Props:
 * - onLogin: function to call with email/password
 * - loginError: error message to display
 */
import React, { useState } from "react";

function Login({ onLogin, loginError }) {
  const [email, setEmail] = useState("kayvan@mail.com");
  const [password, setPassword] = useState("1000");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) {
      onLogin({ email, password });
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <form className="p-4 rounded shadow bg-white" style={{ minWidth: 320 }} onSubmit={handleSubmit}>
        <h2 className="mb-4 text-center">Login</h2>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {loginError && (
          <div className="alert alert-danger py-1">{loginError}</div>
        )}
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}

export default Login;
