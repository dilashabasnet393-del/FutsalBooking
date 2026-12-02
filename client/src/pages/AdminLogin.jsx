
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Trophy } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroFutsal from "../assets/hero-futsal.jpg";
import API from "../api";
import "../App.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      const { token, user } = response.data;

      if (user.role !== "admin") {
        setError("Access denied. Admin accounts only.");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/admin-dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Admin login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="login-page">
        <div className="login-layout">
          <section
            className="login-visual"
            style={{ backgroundImage: `url(${heroFutsal})` }}
          >
            <div className="login-visual-overlay">
              <div className="login-brand">
                <Trophy size={30} />
                <span>FutsalBook Admin</span>
              </div>

              <div className="login-visual-content">
                <span className="login-tagline">ADMIN PORTAL</span>
                <h1>Manage Your Courts. Manage Your Game.</h1>
                <p>Sign in to manage courts, bookings, and users.</p>
              </div>
            </div>
          </section>

          <section className="login-form-section">
            <div className="login-form-container">
              <div className="login-heading">
                <span className="login-small-heading">ADMIN ACCESS</span>
                <h2>Admin Login</h2>
                <p>Enter your administrator account details.</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="login-input-group">
                  <label htmlFor="email">Email Address</label>
                  <div className="login-field">
                    <Mail size={19} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter admin email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="login-input-group">
                  <label htmlFor="password">Password</label>
                  <div className="login-field">
                    <Lock size={19} />
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Signing In..." : "Admin Sign In"}
                  <ArrowRight size={19} />
                </button>
              </form>

              <div className="login-register">
                <p>
                  Not an admin? <Link to="/login">User Login</Link>
                </p>
              </div>

              <div className="login-back-home">
                <Link to="/">← Back to Home</Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AdminLogin;
