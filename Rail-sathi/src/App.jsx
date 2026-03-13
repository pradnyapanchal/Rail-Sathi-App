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

      <Route element={<Layout />}>
        <Route path="/journey" element={<JourneyTicketFeature />}>
          <Route path="book-ticket" element={<BookTicket />} />
          <Route path="history" element={<BookingHistory />} />
          <Route path="cancel-ticket" element={<CancelTicket />} />
          <Route path="my-bookings" element={<ShowTicket />} />
        </Route>

        <Route path="/qr" element={<QuickBooking />} />
      </Route>
    </Routes>
  );
};

export default App;

{
  /* <Route element={<Layout />}>
  <Route path="/journey" element={<JourneyTicketFeature />}>
    <Route path="book-ticket" element={<BookTicket />} />
    <Route path="cancel-ticket" element={<CancelTicket />} />
    <Route path="history" element={<ShowTicket />} />
    <Route path="my-bookings" element={<BookingHistory />} />
  </Route>

  <Route path="/qr" element={<QuickBooking />} />
</Route>; */
}
