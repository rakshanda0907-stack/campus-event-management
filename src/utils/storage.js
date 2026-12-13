
import initialEvents from "../data/events";

const EVENT_KEY = "campus_events";
const REGISTRATION_KEY = "campus_registrations";

// Get all events
export const getEvents = () => {
  const savedEvents = localStorage.getItem(EVENT_KEY);

  if (savedEvents === null) {
    localStorage.setItem(
      EVENT_KEY,
      JSON.stringify(initialEvents)
    );

    return initialEvents;
  }

  return JSON.parse(savedEvents);
};

// Save all events
export const saveEvents = (events) => {
  localStorage.setItem(
    EVENT_KEY,
    JSON.stringify(events)
  );
};

// Get all registrations
export const getRegistrations = () => {
  return JSON.parse(
    localStorage.getItem(REGISTRATION_KEY) || "[]"
  );
};

// Save a registration
export const saveRegistration = (registration) => {
  const registrations = getRegistrations();

  registrations.push(registration);

  localStorage.setItem(
    REGISTRATION_KEY,
    JSON.stringify(registrations)
  );
};

// Check duplicate registration
export const isRegistered = (eventId, email) => {
  const registrations = getRegistrations();

  return registrations.some(
    (reg) =>
      reg.eventId === eventId &&
      reg.email.toLowerCase() === email.toLowerCase()
  );
};
