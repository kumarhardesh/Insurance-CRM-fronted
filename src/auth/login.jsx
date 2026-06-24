import React, { useState } from "react";
import "./login.css";
import Dashboard from "../components/dashboard";
import { useNavigate } from "react-router-dom";
const LoginScreen = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    fetch("http://localhost:3001/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => {

        if (!response.ok) throw new Error("Login failed! Check credentials.");

        return response.json();

      })
      .then((data) => {
        localStorage.setItem("jwt_token", data.token);
        localStorage.setItem("username", data.username);
        localStorage.setItem("role", data.role);
        navigate("/choose");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };
  return (
    <div className="split-layout-container">
      {/* LEFT SIDE: Form */}
      <div className="left-workspace-side">
        <div className="login-form-inner-wrapper">
         
          {/* Logo Section - Centered */}
          <div className="brand-logo-frame" style={{
            marginBottom: '30px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <svg width="250" height="70" viewBox="0 0 450 90" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(10, 5)">
                <path d="M40 2L75 12C75 40 40 80 40 80L5 40C5 12 40 2 40 2Z" fill="#113a70" stroke="#113a70" strokeWidth="4" strokeLinejoin="round"/>

                <text x="105" y="52" fill="#113a70" fontSize="46" fontWeight="bold" fontFamily="Arial, sans-serif">Insure</text>

                <text x="242" y="52" fill="#00bcd4" fontSize="46" fontWeight="bold" fontFamily="Arial, sans-serif">CRM</text>
              </g>
            </svg>
          </div>
          <div className="left-typography-header">
            <h2>Login</h2>
            <p>Enter Your Login Credentials Here</p>
          </div>
          <form className="pixel-perfect-form" onSubmit={handleSubmit}>
            <div className="clean-input-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Hardeshdurgadas@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="clean-input-group">
              <label htmlFor="password">Password</label>
              <div className="clean-password-wrapper" style={{display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '6px', paddingRight: '10px'}}>

                <input type={showPassword ? "text" : "password"} id="password" placeholder="***************" style={{ border: 'none', width: '100%', padding: '10px' }} value={password} onChange={(e) => setPassword(e.target.value)} required />

                <span onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer' }}>{showPassword ? "👁️" : "👁️‍🗨️"}</span>

              </div>

            </div>

            <button type="submit" className="clean-submit-action-btn" style={{ marginTop: '20px' }} disabled={loading}>

              {loading ? "Logging in..." : "Sign In"}

            </button>

            {/* REGISTER HERE SECTION */}

            <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>

              <p>Don't have an account?
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  style={{ background: 'none', border: 'none', color: '#113a70', fontWeight: 'bold', cursor: 'pointer', marginLeft: '5px', textDecoration: 'underline' }}

                >

                  Register here

                </button>
              </p>
            </div>
            {error && <p style={{color: 'red', marginTop: '10px', textAlign: 'center'}}>{error}</p>}
          </form>
        </div>
      </div>

      {/* RIGHT SIDE: Dashboard Preview */}
      <div className="right-dashboard-promo-side">
        <div style={{ padding: '20px' }}>
          <Dashboard />
        </div>
        <h3 style={{ color: 'white', textAlign: 'center', marginTop: '20px' }}>Easy-to-Use BPR for Managing Your Business.</h3>
      </div>
    </div>
  );
};
export default LoginScreen; 