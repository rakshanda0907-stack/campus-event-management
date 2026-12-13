
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useEvents from "../utils/useEvents";
import { saveEvents } from "../utils/storage";
import "./AdminDashboard.css";

const emptyForm = {
  title: "",
  category: "Technology",
  date: "",
  time: "",
  venue: "",
  description: "",
  image: ""
};

function AdminDashboard() {

  const { events, setEvents } = useEvents();

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update event
  const handleSubmit = (e) => {
    e.preventDefault();

    let updatedEvents;

    if (editingId !== null) {

      updatedEvents = events.map((event) =>
        event.id === editingId
          ? { ...form, id: editingId }
          : event
      );

      alert("Event updated successfully!");

    } else {

      const newEvent = {
        ...form,
        id: Date.now()
      };

      updatedEvents = [...events, newEvent];

      alert("Event added successfully!");
    }

    setEvents(updatedEvents);
    saveEvents(updatedEvents);

    setForm(emptyForm);
    setEditingId(null);
  };

  // Edit event
  const handleEdit = (event) => {
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      description: event.description,
      image: event.image
    });

    setEditingId(event.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete event
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    const updatedEvents = events.filter(
      (event) => event.id !== id
    );

    setEvents(updatedEvents);
    saveEvents(updatedEvents);

    if (editingId === id) {
      setForm(emptyForm);
      setEditingId(null);
    }

    alert("Event deleted successfully!");
  };

  // Cancel editing
  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  return (
    <div>
      <Navbar />

      <section className="admin-dashboard">

        <h1>Admin Dashboard</h1>

        <p>Manage your campus events here.</p>

        {/* Statistics */}
        <div className="admin-stats">

          <div className="admin-stat-card">
            <h2>{events.length}</h2>
            <p>Total Events</p>
          </div>

          <div className="admin-stat-card">
            <h2>
              {events.filter(
                (event) =>
                  new Date(event.date + "T23:59:59") >= new Date()
              ).length}
            </h2>
            <p>Upcoming Events</p>
          </div>

        </div>

        {/* Add/Edit Form */}
        <div className="admin-form-container">

          <h2>
            {editingId !== null
              ? "Edit Event"
              : "Add New Event"}
          </h2>

          <form
            className="admin-form"
            onSubmit={handleSubmit}
          >

            <label>Event Name</label>

            <input
              type="text"
              name="title"
              placeholder="Enter event name"
              value={form.title}
              onChange={handleChange}
              required
            />

            <label>Category</label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="Technology">Technology</option>
              <option value="Cultural">Cultural</option>
              <option value="Business">Business</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
            </select>

            <label>Event Date</label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

            <label>Event Time</label>

            <input
              type="text"
              name="time"
              placeholder="Example: 10:00 AM"
              value={form.time}
              onChange={handleChange}
              required
            />

            <label>Venue</label>

            <input
              type="text"
              name="venue"
              placeholder="Enter venue"
              value={form.venue}
              onChange={handleChange}
              required
            />

            <label>Description</label>

            <textarea
              name="description"
              placeholder="Describe the event"
              value={form.description}
              onChange={handleChange}
              required
            />

            <label>Image URL</label>

            <input
              type="url"
              name="image"
              placeholder="Paste an image URL"
              value={form.image}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editingId !== null
                ? "Update Event"
                : "Add Event"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
              >
                Cancel Editing
              </button>
            )}

          </form>

        </div>

        {/* Event Management Table */}
        <div className="admin-table-container">

          <h2>Manage Events</h2>

          <div className="table-scroll">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {events.map((event) => (

                  <tr key={event.id}>

                    <td>{event.title}</td>

                    <td>{event.category}</td>

                    <td>{event.date}</td>

                    <td>{event.venue}</td>

                    <td className="action-buttons">

                      <button
                        onClick={() => handleEdit(event)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(event.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

                {events.length === 0 && (
                  <tr>
                    <td colSpan="5">
                      No events available.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default AdminDashboard;
