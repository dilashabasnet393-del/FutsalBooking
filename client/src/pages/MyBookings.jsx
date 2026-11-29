
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Trophy
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api";
import "../App.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your bookings.");
          return;
        }

        const response = await API.get("/bookings/my-bookings", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setBookings(response.data.bookings || []);

      } catch (err) {
        console.error("Fetch bookings error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load your bookings."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <>
      <Navbar />

      <main style={{ padding: "50px 8%", minHeight: "70vh" }}>
        <h1>My Bookings</h1>
        <p>Manage and view your futsal court bookings.</p>

        {loading ? (
          <p>Loading your bookings...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : bookings.length === 0 ? (
          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <CalendarDays size={55} />
            <h2>No Bookings Yet</h2>
            <p>You haven't booked any futsal courts yet.</p>
            <Link to="/courts">Explore Courts</Link>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            marginTop: "30px"
          }}>
            {bookings.map((booking) => (
              <div
                key={booking._id}
                style={{
                  padding: "25px",
                  border: "1px solid #ddd",
                  borderRadius: "12px"
                }}
              >
                <Trophy size={28} />

                <h2>
                  {booking.court?.name || "Futsal Court"}
                </h2>

                <p>
                  <MapPin size={16} />{" "}
                  {booking.court?.location || "Location unavailable"}
                </p>

                <p>
                  <CalendarDays size={16} />{" "}
                  {booking.bookingDate
                    ? new Date(booking.bookingDate).toLocaleDateString()
                    : "Date unavailable"}
                </p>

                <p>
                  <Clock size={16} />{" "}
                  {booking.startTime} - {booking.endTime}
                </p>

                <p>
                  <strong>Total Price:</strong> Rs. {booking.totalPrice}
                </p>

                <p>
                  <strong>Status:</strong> {booking.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default MyBookings;
