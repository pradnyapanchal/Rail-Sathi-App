import React from "react";
const Footer = () => {
  return (
    <footer
      className="
      fixed bottom-0 left-0 w-full z-50
      bg-white border-t
      h-14 sm:h-16
      flex items-center justify-around
      text-xs sm:text-sm
      shadow-inner
    "
    >
      <button>Home</button>
      <button>My Bookings</button>
      <button>You</button>
      <button>Profile</button>
    </footer>
  );
};

export default Footer;
