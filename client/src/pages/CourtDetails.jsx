
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  ArrowLeft
} from "lucide-react";

import indoorFutsal from "../assets/indoor-futsal.jpg";
import rooftopFutsal from "../assets/rooftop-futsal.jpg";
import outdoorFutsal from "../assets/outdoor-futsal.jpg";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api";

import "../App.css";

function CourtDetails() {
  const { id } = useParams();

  const [court, setCourt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary images assigned according to court order
  const courtImages = [
    indoorFutsal,
    rooftopFutsal,
    outdoorFutsal
  ];

  // Fetch one court using its MongoDB ID
  useEffect(() => {
    const fetchCourt = async () => {
      try {
        const response = await API.get(`/courts/${id}`);
        setCourt(response.data);
      } catch (err) {
        console.error("Court details error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load court details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourt();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="court-details-page">
          <p>Loading court details...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !court) {
    return (
      <>
        <Navbar />
        <main className="court-not-found">
          <h2>Court Not Found</h2>
          <p>{error || "This court does not exist."}</p>
          <Link to="/courts">Back to Explore Courts</Link>
        </main>
        <Footer />
      </>
    );
  }

  // Find this court's position in the database list
  const imageIndex = court._id
    ? court._id.charCodeAt(court._id.length - 1) % courtImages.length
    : 0;

  return (
    <>
      <Navbar />

      <main className="court-details-page">

        <Link to="/courts" className="back-link">
          <ArrowLeft size={18} />
          Back to Courts
        </Link>

        <div className="details-container">

          <div className="details-image">
            <img
              src={courtImages[imageIndex]}
              alt={court.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          </div>

          <div className="details-info">

            <span className="details-tag">
              FUTSAL COURT
            </span>

            <h1>{court.name}</h1>

            <p className="details-location">
              <MapPin size={18} />
              {court.location}
            </p>

            <p className="details-description">
              {court.description ||
                "Enjoy your game at this futsal facility."}
            </p>

            <div className="details-price">
              Rs. {court.pricePerHour}
              <span> / hour</span>
            </div>

            <p className="details-time">
              <Clock size={17} />
              Booking times will be selected during booking.
            </p>

            <Link
              to={`/book/${court._id}`}
              className="book-court-btn"
            >
              Book This Court
            </Link>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default CourtDetails;
