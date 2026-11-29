
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, Clock, MapPin, Trophy } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api";
import "../App.css";

function Booking() {
  const { courtId } = useParams();
  const navigate = useNavigate();

  const [court, setCourt] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourt = async () => {
      try {
        const response = await API.get(`/courts/${courtId}`);
        setCourt(response.data.court || response.data);
      } catch (err) {
        console.error("Court fetch error:", err);
        setError("Unable to load court details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourt();
  }, [courtId]);

  const calculatePrice = () => {
    if (!startTime || !endTime || endTime <= startTime) {
      return 0;
    }

    const start = startTime.split(":").map(Number);
    const end = endTime.split(":").map(Number);

    const startMinutes = start[0] * 60 + start[1];
    const endMinutes = end[0] * 60 + end[1];

    const hours = (endMinutes - startMinutes) / 60;

    return hours * (court?.pricePerHour || 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!court || calculatePrice() <= 0) {
      setError("Please select a valid start and end time.");
      return;
    }

    setSubmitting(true);

    try {
      await API.post(
        "/bookings",
        {
          court: courtId,
          bookingDate,
          startTime,
          endTime,
          totalPrice: calculatePrice()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Booking created successfully!");
      navigate("/my-bookings");

    } catch (err) {
      console.error("Booking error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to create booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <><Navbar /><p>Loading court details...</p><Footer /></>;
  }

  if (!court) {
    return <><Navbar /><p>{error || "Court not found."}</p><Footer /></>;
  }

  return (
    <>
      <Navbar />

      <main style={{ padding: "50px 8%", minHeight: "70vh" }}>
        <h1>Book Your Court</h1>
        <p>Choose your preferred date and playing time.</p>

        <div style={{
          maxWidth: "650px",
          margin: "30px auto",
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "15px"
        }}>
          <Trophy size={35} />

          <h2>{court.name}</h2>

          <p><MapPin size={16} /> {court.location}</p>

          <p>
            Price per hour: Rs. {court.pricePerHour}
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginTop: "20px" }}>
              <label>Booking Date</label>
              <input
                type="date"
                value={bookingDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setBookingDate(e.target.value)}
                required
                style={{ display: "block", width: "100%", padding: "12px", marginTop: "8px" }}
              />
            </div>

            <div style={{ marginTop: "20px" }}>
              <label>Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                style={{ display: "block", width: "100%", padding: "12px", marginTop: "8px" }}
              />
            </div>

            <div style={{ marginTop: "20px" }}>
              <label>End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                style={{ display: "block", width: "100%", padding: "12px", marginTop: "8px" }}
              />
            </div>

            <div style={{
              marginTop: "25px",
              padding: "15px",
              background: "#f5f5f5",
              borderRadius: "10px"
            }}>
              <h3>
                Total Price: Rs. {calculatePrice()}
              </h3>
            </div>

            {error && (
              <p style={{ color: "red", marginTop: "15px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{
                marginTop: "20px",
                padding: "14px 25px",
                cursor: "pointer"
              }}
            >
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Booking;
