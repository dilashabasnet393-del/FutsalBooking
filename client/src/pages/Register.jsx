
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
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
import "../App.css";
import API from "../api";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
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

  try {
    const response = await API.post("/auth/register", {
      name: formData.name,
      email: formData.email,
      password: formData.password
    });

    alert(response.data.message);

    setFormData({
      name: "",
      email: "",
      password: ""
    });

  } catch (error) {
    console.error("Registration error:", error);

    alert(
      error.response?.data?.message ||
      "Registration failed. Please try again."
    );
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
                <span>FutsalBook</span>
              </div>

              <div className="login-visual-content">
                <span className="login-tagline">
                  JOIN THE GAME
                </span>

                <h1>
                  Create Your
                  <br />
                  Account.
                  <br />
                  Start Playing.
                </h1>

                <p>
                  Join FutsalBook and discover courts,
                  manage bookings and enjoy your game.
                </p>
              </div>
            </div>
          </section>

          <section className="login-form-section">
            <div className="login-form-container">

              <div className="login-heading">
                <span className="login-small-heading">
                  GET STARTED
                </span>

                <h2>Create Account</h2>

                <p>
                  Fill in your details to join FutsalBook.
                </p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="login-input-group">
                  <label htmlFor="name">Full Name</label>

                  <div className="login-field">
                    <User size={19} />

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="login-input-group">
                  <label htmlFor="email">Email Address</label>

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
                  <label htmlFor="password">Password</label>

                  <div className="login-field">
                    <Lock size={19} />

                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      minLength={6}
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

                <button
                  type="submit"
                  className="login-submit"
                >
                  Create Account
                  <ArrowRight size={19} />
                </button>

              </form>

              <div className="login-register">
                <p>
                  Already have an account?{" "}
                  <Link to="/login">Sign In</Link>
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

export default Register;
