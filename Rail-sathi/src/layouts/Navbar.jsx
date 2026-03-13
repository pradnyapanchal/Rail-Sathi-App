import React from "react";

const Navbar = () => {
  return (
    <header
      className="
      fixed top-0 left-0 w-full z-50
      bg-orange-500 text-white
      h-15  
      flex items-center justify-between
      px-8 sm:px-8
      shadow-md 
    "
    >
      <h1 className="text-sm sm:text-lg font-semibold">Rail-Sathi</h1>

      <button className="bg-white text-orange-500 px-5 py-1 rounded-full text-xs sm:text-sm">
        Login
      </button>
    </header>
  );
};

export default Navbar;
