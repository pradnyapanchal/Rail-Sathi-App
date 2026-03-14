import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import Layout from "./layouts/Layout.jsx";

// import Home from "./pages/Home";
import BookTicket from "./features/JourneyTicketFeature/BookTicket";
import JourneyTicketFeature from "./features/JourneyTicketFeature/JourneyTicketFeature";
import QuickBooking from "./features/QuickBooking/QuickBooking.jsx";
import CancelTicket from "./features/JourneyTicketFeature/CancelTicket.jsx";
import ShowTicket from "./features/JourneyTicketFeature/ShowTicket.jsx";
import BookingHistory from "./features/JourneyTicketFeature/BookingHistory.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Registration from "./pages/registration.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/Registration" element={<Registration />} />

      <Route path="features" element={<Layout />}>
        <Route path="journey" element={<JourneyTicketFeature />}>
          <Route path="journey/book-ticket" element={<BookTicket />} />
          <Route path="journey/history" element={<BookingHistory />} />
          <Route path="journey/cancel-ticket" element={<CancelTicket />} />
          <Route path="journey/my-bookings" element={<ShowTicket />} />
        </Route>

        <Route path="qr" element={<QuickBooking />} />
      </Route>
    </Routes>
  );
};

export default App;

// Login
//   ↓
// /features
//   ↓
// FeatureMenu
//   ↓
// Journey Ticket
//   ↓
// /features/journey
//   ↓
// Book Ticket
//   ↓
// /features/journey/book-ticket
