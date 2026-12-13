
import React from "react";
import { Link } from "react-router-dom";
import "./EventCard.css";

function EventCard({ event }) {
  return (
    <div className="event-card">

      <img
        src={event.image}
        alt={event.title}
        className="event-image"
      />

      <div className="event-content">

        <span className="event-category">
          {event.category}
        </span>

        <h3>{event.title}</h3>

        <p className="event-info">
          📅 {event.date}
        </p>

        <p className="event-info">
          🕒 {event.time}
        </p>

        <p className="event-info">
          📍 {event.venue}
        </p>

        <p className="event-description">
          {event.description}
        </p>

        <Link
          to={`/event/${event.id}`}
          className="event-button"
        >
          View Details →
        </Link>

      </div>
    </div>
  );
}

export default EventCard;
