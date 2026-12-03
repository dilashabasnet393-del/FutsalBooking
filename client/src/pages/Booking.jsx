
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

function Booking() {
  const { courtId } = useParams();
  const navigate = useNavigate();

  const [court, setCourt] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [bookedSlots, setBookedSlots] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [courtAvailable, setCourtAvailable] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Get today's local date
  const today = new Date();
  const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  // Fetch court details
  useEffect(() => {
    let ignore = false;

    const fetchCourt = async () => {
      try {
        const response = await API.get(`/courts/${courtId}`);

        if (!ignore) {
          setCourt(response.data.court || response.data);
        }
      } catch (err) {
        console.error("Court fetch error:", err);

        if (!ignore) {
          setError("Unable to load court details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchCourt();

    return () => {
      ignore = true;
    };
  }, [courtId]);

  // Fetch booked slots when the user selects a date
  useEffect(() => {
    if (!bookingDate) return;

    let ignore = false;

    const fetchAvailability = async () => {
      try {
        const response = await API.get("/bookings/availability", {
          params: {
            courtId,
            date: bookingDate
          }
        });

        if (!ignore) {
          setBookedSlots(response.data.bookedSlots || []);
          setCourtAvailable(response.data.courtAvailable);
          setAvailabilityError("");
        }
      } catch (err) {
        console.error("Availability error:", err);

        if (!ignore) {
          setAvailabilityError(
            err.response?.data?.message ||
            "Unable to check court availability."
          );
        }
      } finally {
        if (!ignore) {
          setAvailabilityLoading(false);
        }
      }
    };

    fetchAvailability();

    return () => {
      ignore = true;
    };
  }, [bookingDate, courtId]);

  // Handle date selection
  const handleDateChange = (e) => {
    setBookingDate(e.target.value);

    // Clear previous time selections
    setStartTime("");
    setEndTime("");

    // Clear previous availability information
    setBookedSlots([]);
    setCourtAvailable(null);
    setAvailabilityError("");
    setAvailabilityLoading(Boolean(e.target.value));
    setError("");
  };

  // Convert HH:MM into minutes
  const timeToMinutes = (time) => {
    if (!time) return 0;

    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
  };

  // Calculate booking price
  const calculatePrice = () => {
    if (!court || !startTime || !endTime) {
      return 0;
    }

    const start = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);

    if (end <= start) {
      return 0;
    }

    const hours = (end - start) / 60;

    return hours * court.pricePerHour;
  };

  // Check whether selected time overlaps an existing booking
  const isSlotBooked = () => {
    if (!startTime || !endTime) {
      return false;
    }

    const selectedStart = timeToMinutes(startTime);
    const selectedEnd = timeToMinutes(endTime);

    if (selectedEnd <= selectedStart) {
      return false;
    }

    return bookedSlots.some((slot) => {
      const bookedStart = timeToMinutes(slot.startTime);
      const bookedEnd = timeToMinutes(slot.endTime);

      return (
        selectedStart < bookedEnd &&
        selectedEnd > bookedStart
      );
    });
  };

  // Validate one-hour booking
  const isValidOneHourSlot = () => {
    if (!startTime || !endTime) {
      return false;
    }

    const start = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);

    return (
      startTime.endsWith(":00") &&
      endTime.endsWith(":00") &&
      end - start === 60
    );
  };

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!bookingDate) {
      setError("Please select a booking date.");
      return;
    }

    if (availabilityLoading) {
      setError("Please wait while availability is checked.");
      return;
    }

    if (availabilityError) {
      setError("Unable to verify availability. Please try again.");
      return;
    }

    if (courtAvailable === false) {
      setError("This court is currently unavailable.");
      return;
    }

    if (!isValidOneHourSlot()) {
      setError("Please select a valid one-hour slot.");
      return;
    }

    if (isSlotBooked()) {
      setError("This time slot is already booked. Please select another time.");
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
    return (
      <>
        <Navbar />
        <p>Loading court details...</p>
        <Footer />
      </>
    );
  }

  if (!court) {
    return (
      <>
        <Navbar />
        <p>{error || "Court not found."}</p>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main style={{ padding: "50px 8%", minHeight: "70vh" }}>
        <h1>Book Your Court</h1>

        <p>Choose your preferred date and playing time.</p>

        <div
          style={{
            maxWidth: "650px",
            margin: "30px auto",
            padding: "30px",
            border: "1px solid #ddd",
            borderRadius: "15px"
          }}
        >
          <Trophy size={35} />

          <h2>{court.name}</h2>

          <p>
            <MapPin size={16} /> {court.location}
          </p>

          <p>
            Price per hour: Rs. {court.pricePerHour}
          </p>

          <form onSubmit={handleSubmit}>
            {/* Booking Date */}
            <div style={{ marginTop: "20px" }}>
              <label>Booking Date</label>

              <input
                type="date"
                value={bookingDate}
                min={minDate}
                onChange={handleDateChange}
                required
                style={{
                  display: "block",
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px"
                }}
              />
            </div>

            {/* Availability Information */}
            {bookingDate && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "15px",
                  background: "#f5f5f5",
                  borderRadius: "10px"
                }}
              >
                <h3>
                  <CalendarDays size={19} /> Slot Availability
                </h3>

                {availabilityLoading ? (
                  <p>Checking available slots...</p>
                ) : availabilityError ? (
                  <p style={{ color: "red" }}>
                    {availabilityError}
                  </p>
                ) : courtAvailable === false ? (
                  <p style={{ color: "red" }}>
                    This court is currently unavailable.
                  </p>
                ) : (
                  <>
                    <p style={{ color: "green", marginTop: "10px" }}>
                      Court availability checked successfully.
                    </p>

                    {bookedSlots.length === 0 ? (
                      <p>No bookings yet for this date.</p>
                    ) : (
                      <>
                        <p style={{ marginTop: "12px" }}>
                          Already booked slots:
                        </p>

                        {bookedSlots.map((slot, index) => (
                          <p
                            key={`${slot.startTime}-${index}`}
                            style={{
                              color: "#dc2626",
                              marginTop: "8px",
                              fontWeight: "600"
                            }}
                          >
                            <Clock size={15} />{" "}
                            {slot.startTime} - {slot.endTime} — Booked
                          </p>
                        ))}
                      </>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Start Time */}
            <div style={{ marginTop: "20px" }}>
              <label>Start Time</label>

              <input
                type="time"
                value={startTime}
                step="3600"
                onChange={(e) => {
                  setStartTime(e.target.value);
                  setError("");
                }}
                required
                style={{
                  display: "block",
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px"
                }}
              />
            </div>

            {/* End Time */}
            <div style={{ marginTop: "20px" }}>
              <label>End Time</label>

              <input
                type="time"
                value={endTime}
                step="3600"
                onChange={(e) => {
                  setEndTime(e.target.value);
                  setError("");
                }}
                required
                style={{
                  display: "block",
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px"
                }}
              />
            </div>

            {/* Selected Slot Conflict */}
            {isSlotBooked() && (
              <p
                style={{
                  color: "#dc2626",
                  marginTop: "15px",
                  fontWeight: "600"
                }}
              >
                This time slot is already booked. Please select another time.
              </p>
            )}

            {/* Total Price */}
            <div
              style={{
                marginTop: "25px",
                padding: "15px",
                background: "#f5f5f5",
                borderRadius: "10px"
              }}
            >
              <h3>
                Total Price: Rs. {calculatePrice()}
              </h3>
            </div>

            {error && (
              <p style={{ color: "red", marginTop: "15px" }}>
                {error}
              </p>
            )}

            {/* Confirm Booking */}
            <button
              type="submit"
              disabled={
                submitting ||
                availabilityLoading ||
                isSlotBooked() ||
                (courtAvailable === false)
              }
              style={{
                marginTop: "20px",
                padding: "14px 25px",
                cursor: "pointer",
                opacity:
                  submitting ||
                  availabilityLoading ||
                  isSlotBooked() ||
                  courtAvailable === false
                    ? 0.6
                    : 1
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
