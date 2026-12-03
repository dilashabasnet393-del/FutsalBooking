
import {
  MapPin,
  CalendarDays,
  Clock,
  ArrowRight,
  Trophy,
  ShieldCheck,
  Star
} from "lucide-react";

import heroFutsal from "../assets/hero-futsal.jpg";
import footballCourt from "../assets/football-court.jpg";
import "../App.css";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

function Home() {
  return (
    <>
      {/* Reusable Navbar */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <Trophy size={16} />
              Your Game, Your Time
            </div>

            <h1>
              Book Your Game.
              <br />
              <span>Own The Court.</span>
            </h1>

            <p>
              Find the perfect futsal court, choose your
              preferred time and book your next game
              effortlessly.
            </p>

            <div className="hero-buttons">
              <a href="#courts" className="primary-btn">
                Explore Courts
                <ArrowRight size={18} />
              </a>

              <a href="#about" className="secondary-btn">
                Learn More
              </a>
            </div>

            <div className="hero-features">
              <div>
                <ShieldCheck size={19} />
                Easy Booking
              </div>

              <div>
                <Clock size={19} />
                Flexible Timing
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hero-visual photo-hero">
            <img
              src={heroFutsal}
              alt="Players enjoying a futsal match"
              className="hero-futsal-image"
            />

            <div className="photo-overlay">
              <span>PLAY YOUR GAME</span>

              <h3>Find Your Perfect Court</h3>

              <p>
                Choose your court. Pick your time.
                Enjoy your game.
              </p>
            </div>

            <div className="floating-card">
              <Star size={19} fill="currentColor" />

              <div>
                <strong>Ready to play?</strong>
                <p>Book your next match!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section" id="about">
          <div className="section-heading">
            <span>WHY CHOOSE US?</span>

            <h2>Everything You Need to Play</h2>

            <p>
              A simple and convenient way to manage your
              futsal bookings.
            </p>
          </div>

          <div className="feature-cards">
            <div className="feature-card">
              <div className="feature-icon">
                <MapPin size={25} />
              </div>

              <h3>Find Courts</h3>

              <p>
                Explore available futsal courts and
                choose your preferred location.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <CalendarDays size={25} />
              </div>

              <h3>Easy Booking</h3>

              <p>
                Select your date and time and
                reserve your court easily.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Clock size={25} />
              </div>

              <h3>Manage Bookings</h3>

              <p>
                View your bookings and manage
                your reservations in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Courts Section */}
        <section className="courts-section" id="courts">
          <div className="section-heading">
            <span>LET'S PLAY</span>

            <h2>Explore Our Courts</h2>

            <p>
              Discover courts and find the perfect place
              for your next game.
            </p>
          </div>

          <div className="courts-placeholder">
            <MapPin size={30} />

            <h3>Courts Coming Soon</h3>

            <p>
              We will display real court information
              from our MongoDB database here.
            </p>
          </div>
        </section>

        {/* Football Court Image Section */}
        <section className="court-image-section">
          <div className="court-image-container">
            <img
              src={footballCourt}
              alt="Green futsal football court"
              className="football-court-image"
            />
          </div>
        </section>
      </main>

      {/* Reusable Footer */}
      <Footer />
    </>
  );
}

export default Home;
