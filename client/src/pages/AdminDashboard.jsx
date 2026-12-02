
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trophy, Users, CalendarDays, PlusCircle, LogOut } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../App.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      if (parsedUser.role !== "admin") {
        navigate("/dashboard", { replace: true });
        return;
      }

      setUser(parsedUser);
      fetchCourts(token);
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const fetchCourts = async (token) => {
    try {
      const response = await fetch("http://localhost:5000/api/courts", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error("Unable to load courts");
      }

      const data = await response.json();
      setCourts(data.courts || []);
      
    } catch (error) {
      console.error("Court loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return <p>Loading admin dashboard...</p>;
  }

  return (
    <>
      <Navbar />

      <main style={{ padding: "50px 8%", minHeight: "70vh" }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.name}!</p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "30px"
        }}>
          <div style={{
            padding: "25px",
            background: "#f5f5f5",
            borderRadius: "12px",
            minWidth: "180px"
          }}>
            <Trophy size={30} />
            <h2>{courts.length}</h2>
            <p>Total Courts</p>
          </div>

          <div style={{
            padding: "25px",
            background: "#f5f5f5",
            borderRadius: "12px",
            minWidth: "180px"
          }}>
            <Users size={30} />
            <h2>Admin</h2>
            <p>Account Role</p>
          </div>
        </div>

        <section style={{ marginTop: "35px" }}>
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
                <p>Price per hour: Rs. {court.pricePerHour}</p>
                <p>
                  Availability: {court.available ? "Available" : "Unavailable"}
                </p>
              </div>
            ))
          )}
        </section>

        <button
          onClick={handleLogout}
          style={{ marginTop: "30px", padding: "12px 20px" }}
        >
          <LogOut size={18} /> Logout
        </button>
      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;
