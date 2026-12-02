
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Trophy
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroFutsal from "../assets/hero-futsal.jpg";
import API from "../api";
import "../App.css";

function Login() {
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

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
      } else {
          navigate("/dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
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
            style={{
              backgroundImage: `url(${heroFutsal})`
            }}
          >
            <div className="login-visual-overlay">

              <div className="login-brand">
                <Trophy size={30} />
                <span>FutsalBook</span>
              </div>

              <div className="login-visual-content">
                <span className="login-tagline">
                  WELCOME BACK
                </span>

                <h1>
                  Your Game.
                  <br />
                  Your Court.
                  <br />
                  Your Moment.
                </h1>

                <p>
                  Get back on the court. Sign in to manage
                  your bookings and enjoy your next game.
                </p>
              </div>

            </div>
          </section>

          <section className="login-form-section">
            <div className="login-form-container">

              <div className="login-heading">
                <span className="login-small-heading">
                  LET'S PLAY
                </span>

                <h2>Welcome Back!</h2>

                <p>
                  Enter your details to access your account.
                </p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="login-input-group">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <div className="login-field">
                    <Mail size={19} />

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="login-input-group">
                  <label htmlFor="password">
                    Password
                  </label>

                  <div className="login-field">
                    <Lock size={19} />

                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p style={{ color: "red" }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Signing In..." : "Sign In"}
                  <ArrowRight size={19} />
                </button>

              </form>

              <div className="login-register">
                <p>
                  Don't have an account?{" "}
                  <Link to="/register">
                    Create an account
                  </Link>
                </p>
              </div>

              <div className="login-back-home">
                <Link to="/">
                  ← Back to Home
                </Link>
              </div>

            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;
