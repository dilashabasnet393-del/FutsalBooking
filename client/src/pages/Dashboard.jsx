
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Trophy, CalendarDays, LogOut } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || !user) {
      navigate("/login", { replace: true });
    }
  }, [navigate, user]);

  if (!user || !localStorage.getItem("token")) {
    return <p>Loading dashboard...</p>;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <main style={{ padding: "60px 8%", minHeight: "70vh" }}>
        <h1>Welcome, {user.name}!</h1>
        <p>Welcome to your FutsalBook dashboard.</p>

        <div style={{
          padding: "30px",
          borderRadius: "15px",
          background: "#f5f5f5",
          marginTop: "25px"
        }}>
          <Trophy size={35} />
          <h2>Your Profile</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>

        <div style={{
          display: "flex",
          gap: "15px",
          marginTop: "25px"
        }}>
          <Link to="/my-bookings">
          <CalendarDays size={18} /> My Bookings
          </Link>

          <button onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
