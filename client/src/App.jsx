
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ExploreCourts from "./pages/ExploreCourts";
import CourtDetails from "./pages/CourtDetails";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MyBookings from "./pages/MyBookings";
import Booking from "./pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courts" element={<ExploreCourts />} />
        <Route path="/courts/:id" element={<CourtDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/my-bookings" element={<MyBookings />} /> 
        <Route path="/book/:courtId" element={<Booking />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
