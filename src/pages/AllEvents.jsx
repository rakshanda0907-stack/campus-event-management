
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import useEvents from "../utils/useEvents";
import "./AllEvents.css";

function AllEvents() {
const { events } = useEvents();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter((event) => {

    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Navbar />

      <section className="all-events">

        <h1>Explore All Events</h1>

        <p>
          Find exciting events happening around your campus.
        </p>

        <SearchBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

        <div className="events-grid">

          {filteredEvents.length > 0 ? (

            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))

          ) : (

            <p>No events found.</p>

          )}

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default AllEvents;
