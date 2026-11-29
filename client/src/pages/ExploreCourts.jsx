
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Search,
  ArrowRight
} from "lucide-react";

import indoorFutsal from "../assets/indoor-futsal.jpg";
import rooftopFutsal from "../assets/rooftop-futsal.jpg";
import outdoorFutsal from "../assets/outdoor-futsal.jpg";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api";

import "../App.css";

function ExploreCourts() {
  const [search, setSearch] = useState("");
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary images assigned to courts in display order
  const courtImages = [
    indoorFutsal,
    rooftopFutsal,
    outdoorFutsal
  ];

  // Fetch courts from MongoDB
  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const response = await API.get("/courts");
        setCourts(response.data.courts || []);
      } catch (err) {
        console.error("Fetch courts error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load courts. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourts();
  }, []);

  // Search courts
  const filteredCourts = courts.filter((court) =>
    `${court.name} ${court.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="explore-page">

        <section className="explore-header">
          <span className="explore-tag">
            FIND YOUR PLAYING FIELD
          </span>

          <h1>
            Explore Futsal <span>Courts</span>
          </h1>

          <p>
            Find and book your favourite futsal courts.
          </p>

          <div className="court-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search by court name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <section className="courts-section">

          <div className="courts-heading">
            <div>
              <h2>Available Courts</h2>
              <p>
                Choose a court and get ready to play.
              </p>
            </div>

            <span>
              {filteredCourts.length} Courts Found
            </span>
          </div>

          {loading && <p>Loading courts...</p>}

          {!loading && error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          {!loading && !error && (
            <div className="courts-grid">

              {filteredCourts.length > 0 ? (
                filteredCourts.map((court) => {
                  const imageIndex =
                    courts.findIndex((item) => item._id === court._id) %
                    courtImages.length;

                  return (
                    <article
                      className="court-card"
                      key={court._id}
                    >

                      <div className="court-image">
                        <img
                          src={courtImages[imageIndex]}
                          alt={court.name}
                        />

                        <span className="available-label">
                          {court.available ? "Available" : "Unavailable"}
                        </span>
                      </div>

                      <div className="court-info">

                        <div className="court-name-rating">
                          <h3>{court.name}</h3>
                        </div>

                        <p className="court-location">
                          <MapPin size={16} />
                          {court.location}
                        </p>

                        <div className="court-card-bottom">

                          <p>
                            Rs. {court.pricePerHour}
                            <span> / hour</span>
                          </p>

                          <Link
                            to={`/courts/${court._id}`}
                            className="view-court-btn"
                          >
                            View Details
                            <ArrowRight size={16} />
                          </Link>

                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <p className="no-courts">
                  No courts found. Try another search.
                </p>
              )}

            </div>
          )}

        </section>
      </main>

      <Footer />
    </>
  );
}

export default ExploreCourts;
