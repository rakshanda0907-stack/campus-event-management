
import { useState, useEffect } from "react";
import { getEvents } from "./storage";

function useEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  return { events, setEvents };
}

export default useEvents;
