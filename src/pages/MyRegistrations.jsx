
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getRegistrations } from "../utils/storage";
import "./MyRegistrations.css";

function MyRegistrations() {

  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    setRegistrations(getRegistrations());
  }, []);

  return (
    <div>
      <Navbar />

      <section className="my-registrations">

        <h1>My Registrations</h1>

        <p>Track the events you have joined.</p>

        {registrations.length === 0 ? (

          <div className="empty-message">
            <h3>No registrations yet!</h3>
            <p>Explore events and register to participate.</p>
          </div>

        ) : (

          <div className="registration-list">

            {registrations.map((registration, index) => (

              <div className="registration-card" key={index}>

                <h3>{registration.eventTitle}</h3>

                <p>Student: {registration.name}</p>

                <p>Email: {registration.email}</p>

                <p>
                  Registered on: {registration.registrationDate}
                </p>

              </div>

            ))}

          </div>

        )}

      </section>

      <Footer />
    </div>
  );
}

export default MyRegistrations;
