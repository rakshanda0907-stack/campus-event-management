
import React from "react";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";
import Footer from "../components/Footer";
import useEvents from "../utils/useEvents";
import "./Home.css";

function Home() {
  const { events } = useEvents();
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            YOUR CAMPUS, YOUR EXPERIENCE
          </span>

          <h1>
            Discover Events.
            <br />
            Create Memories.
          </h1>

          <p>
            Explore exciting campus events,
            connect with students and never
            miss an opportunity to participate.
          </p>

          <a href="#events" className="hero-button">
            Explore Events →
          </a>
        </div>
      </section>

      {/* Events Section */}
      <section className="events-section" id="events">
        <div className="section-heading">
          <div>
            <span className="section-tag">
              WHAT'S HAPPENING
            </span>

            <h2>Upcoming Events</h2>

            <p>
              Discover what's happening around campus.
            </p>
          </div>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
