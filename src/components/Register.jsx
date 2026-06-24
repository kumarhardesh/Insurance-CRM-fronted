import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Agar icons installed hain
import "../auth/login.css"; // Wahi CSS use hogi jo login ki hai

const Register = () => {
  const [data, setData] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: data.firstName + " " + data.lastName,
        email: data.email,
        password: data.password,
      }),
    });

    const result = await res.json();
    console.log(result);

    if (res.ok) {
      alert("Registration Successful");
      navigate("/login");   // 👈 yahan sahi jagah hai
    }
  };

  return (
    <div className="login-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
      <div className="login-form-inner-wrapper" style={{ width: '400px', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        
        {/* Logo Section */}
        <div className="brand-logo-frame" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <svg width="200" height="60" viewBox="0 0 450 90" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M40 2L75 12C75 40 40 80 40 80L5 40C5 12 40 2 40 2Z" fill="#113a70"/>
             <text x="105" y="52" fill="#113a70" fontSize="46" fontWeight="bold">Insure</text>
             <text x="242" y="52" fill="#00bcd4" fontSize="46" fontWeight="bold">CRM</text>
          </svg>
        </div>

        <h2 style={{ textAlign: 'center', marginBottom: '5px' }}>Register</h2>
        <p style={{ textAlign: 'center', color: '#777', marginBottom: '20px' }}>Create your account. It's free and only takes a minute.</p>

        <form className="pixel-perfect-form" onSubmit={handleRegister}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input type="text" placeholder="First Name" className="clean-input-group" style={{ width: '50%', padding: '10px', marginBottom: '15px' }} onChange={(e) => setData({...data, firstName: e.target.value})} required />
            <input type="text" placeholder="Last Name" className="clean-input-group" style={{ width: '50%', padding: '10px', marginBottom: '15px' }} onChange={(e) => setData({...data, lastName: e.target.value})} required />
          </div>

          <input type="email" placeholder="Email" className="clean-input-group" style={{ width: '100%', padding: '10px', marginBottom: '15px' }} onChange={(e) => setData({...data, email: e.target.value})} required />
          
          <div style={{ position: 'relative', marginBottom: '15px' }}>
            <input type={showPassword ? "text" : "password"} placeholder="Password" className="clean-input-group" style={{ width: '100%', padding: '10px' }} onChange={(e) => setData({...data, password: e.target.value})} required />
            <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '10px', top: '10px', cursor: 'pointer' }}>
               {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <input type="password" placeholder="Confirm Password" className="clean-input-group" style={{ width: '100%', padding: '10px', marginBottom: '15px' }} onChange={(e) => setData({...data, confirmPassword: e.target.value})} required />

          <div style={{ marginBottom: '15px' }}>
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms" style={{ marginLeft: '8px', fontSize: '14px' }}>I accept the Terms of Use & Privacy Policy</label>
          </div>

          <button type="submit" className="clean-submit-action-btn" style={{ width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Register Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;