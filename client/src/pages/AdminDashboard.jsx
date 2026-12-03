
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  Users,
  LogOut,
  PlusCircle
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../App.css";

function AdminDashboard() {
  const navigate = useNavigate();

  // Get logged-in admin
  const [user] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add court form states
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    pricePerHour: "",
    description: ""
  });

  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch all courts
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || !user) {
      navigate("/login", { replace: true });
      return;
    }

    if (user.role !== "admin") {
      navigate("/dashboard", { replace: true });
      return;
    }

    let ignore = false;

    const loadCourts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/courts",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load courts");
        }

        const data = await response.json();

        if (!ignore) {
          setCourts(data.courts || []);
        }

      } catch (error) {
        console.error("Court loading error:", error);

      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadCourts();

    return () => {
      ignore = true;
    };

  }, [navigate, user]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Add new court
  const handleAddCourt = async (e) => {
    e.preventDefault();

    setSaving(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(
        "http://localhost:5000/api/courts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            location: formData.location.trim(),
            pricePerHour: Number(formData.pricePerHour),
            description: formData.description.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to add court."
        );
      }

      // Add newly created court to the existing list
      setCourts((previous) => [
        ...previous,
        data.court
      ]);

      setFormData({
        name: "",
        location: "",
        pricePerHour: "",
        description: ""
      });

      setSuccessMessage("Court added successfully!");

    } catch (error) {
      console.error("Add court error:", error);
      setErrorMessage(error.message || "Something went wrong.");

    } finally {
      setSaving(false);
    }
  };

  // Admin logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  if (!user || user.role !== "admin") {
    return <p>Loading admin dashboard...</p>;
  }

  return (
    <>
      <Navbar />

      <main style={{ padding: "50px 8%", minHeight: "70vh" }}>

        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.name}!</p>

        {/* Dashboard summary */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "30px"
          }}
        >
          <div
            style={{
              padding: "25px",
              background: "#f5f5f5",
              borderRadius: "12px",
              minWidth: "180px"
            }}
          >
            <Trophy size={30} />
            <h2>{courts.length}</h2>
            <p>Total Courts</p>
          </div>

          <div
            style={{
              padding: "25px",
              background: "#f5f5f5",
              borderRadius: "12px",
              minWidth: "180px"
            }}
          >
            <Users size={30} />
            <h2>Admin</h2>
            <p>Account Role</p>
          </div>
        </div>

        {/* Add Court Form */}
        <section
          style={{
            marginTop: "40px",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "12px"
          }}
        >
          <h2>
            <PlusCircle size={22} /> Add New Court
          </h2>

          <form
            onSubmit={handleAddCourt}
            style={{
              display: "grid",
              gap: "15px",
              marginTop: "20px"
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Court Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Court Location"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="pricePerHour"
              placeholder="Price Per Hour"
              value={formData.pricePerHour}
              onChange={handleChange}
              min="0"
              step="any"
              required
            />

            <textarea
              name="description"
              placeholder="Court Description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />

            {successMessage && (
              <p style={{ color: "green" }}>
                {successMessage}
              </p>
            )}

            {errorMessage && (
              <p style={{ color: "red" }}>
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              style={{
                padding: "12px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              {saving ? "Adding Court..." : "Add Court"}
            </button>
          </form>
        </section>

        {/* Existing Courts */}
        <section style={{ marginTop: "40px" }}>
          <h2>Court Management</h2>

          {loading ? (
            <p>Loading courts...</p>
          ) : courts.length === 0 ? (
            <p>No courts found.</p>
          ) : (
            courts.map((court) => (
              <div
                key={court._id}
                style={{
                  padding: "18px",
                  background: "#f5f5f5",
                  borderRadius: "10px",
                  marginTop: "12px"
                }}
              >
                <h3>{court.name}</h3>

                <p>Location: {court.location}</p>

                <p>
                  Price per hour: Rs. {court.pricePerHour}
                </p>

                <p>
                  Description: {court.description || "No description"}
                </p>

                <p>
                  Availability:{" "}
                  {court.available ? "Available" : "Unavailable"}
                </p>
              </div>
            ))
          )}
        </section>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            marginTop: "30px",
            padding: "12px 20px"
          }}
        >
          <LogOut size={18} /> Logout
        </button>

      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;
