
import React, { Suspense, lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import "./App.css";

// Lazy load all pages
const Home = lazy(() => import("./pages/Home"));

const StudentDashboard = lazy(
  () => import("./pages/StudentDashboard")
);

const AllEvents = lazy(
  () => import("./pages/AllEvents")
);

const EventDetails = lazy(
  () => import("./pages/EventDetails")
);

const MyRegistrations = lazy(
  () => import("./pages/MyRegistrations")
);

const AdminDashboard = lazy(
  () => import("./pages/AdminDashboard")
);

const NotFound = lazy(
  () => import("./pages/NotFound")
);

// Loading component
function Loading() {
  return (
    <div className="loading">
      <h2>Loading...</h2>
      <p>Please wait while the page loads.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Suspense fallback={<Loading />}>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/student-dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/events"
            element={<AllEvents />}
          />

          <Route
            path="/event/:id"
            element={<EventDetails />}
          />

          <Route
            path="/my-registrations"
            element={<MyRegistrations />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </Suspense>

    </BrowserRouter>
  );
}

export default App;
