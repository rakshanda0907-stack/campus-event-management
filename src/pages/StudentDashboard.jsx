
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useEvents from "../utils/useEvents";
import { getRegistrations } from "../utils/storage";
import { Link } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
const { events } = useEvents();
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    setRegistrations(getRegistrations());
  }, []);

  return (
    <div>
      <Navbar />

      <section className="student-dashboard">

        <h1>Welcome to Your Dashboard!</h1>

        <p>Manage your campus event activities here.</p>

        <div className="dashboard-stats">

          <div className="stat-card">
            <h2>{events.length}</h2>
            <p>Available Events</p>
          </div>

          <div className="stat-card">
            <h2>{registrations.length}</h2>
            <p>My Registrations</p>
          </div>

        </div>

        <h2 className="dashboard-heading">
          Quick Access
        </h2>

        <div className="dashboard-links">

          <Link to="/events" className="dashboard-link">
            Explore All Events →
          </Link>

          <Link to="/my-registrations" className="dashboard-link">
            My Registrations →
          </Link>

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default StudentDashboard;
