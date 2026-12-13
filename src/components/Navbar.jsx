
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        CampusEvents
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/student-dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/my-registrations">My Registrations</Link>
      </div>

      <Link to="/events" className="nav-button">
        Explore Events
      </Link>

    </nav>
  );
}

export default Navbar;
