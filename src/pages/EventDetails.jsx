
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useEvents from "../utils/useEvents";
import {
  saveRegistration,
  isRegistered
} from "../utils/storage";
import "./EventDetails.css";

function EventDetails() {
  const { events } = useEvents();
  const { id } = useParams();
  const navigate = useNavigate();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (event === undefined) {
  return <h2>Event not found.</h2>;
}

  const handleRegister = (e) => {
    e.preventDefault();

    if (isRegistered(event.id, email)) {
      alert("You have already registered for this event!");
      return;
    }

    saveRegistration({
      eventId: event.id,
      eventTitle: event.title,
      name,
      email,
      registrationDate: new Date().toLocaleDateString()
    });

    alert("Registration successful!");

    navigate("/my-registrations");
  };

  return (
    <div>
      <Navbar />

      <div className="event-details">

        <img
          src={event.image}
          alt={event.title}
          className="details-image"
        />

        <div className="details-content">

          <span className="event-category">
            {event.category}
          </span>

          <h1>{event.title}</h1>

          <p>{event.description}</p>

          <div className="details-info">
            <p>📅 Date: {event.date}</p>
            <p>🕒 Time: {event.time}</p>
            <p>📍 Venue: {event.venue}</p>
          </div>

          <h2>Register for this Event</h2>

          <form
            className="registration-form"
            onSubmit={handleRegister}
          >

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Register Now
            </button>

          </form>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default EventDetails;
