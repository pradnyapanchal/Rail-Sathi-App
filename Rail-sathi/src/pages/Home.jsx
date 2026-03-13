import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Login from "./Login";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="relative  min-h-screen w-full bg-[radial-gradient(circle,var(--color-orange-200),var(--color-orange-100),var(--color-orange-400))] flex justify-center items-center px-5">
        <img
          src="indianrailways.avif"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* <div className="absolute inset-0  backdrop-blur-xs  "></div> */}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-orange-900/40 to-black/60"></div>

        {/* <div
          className="relative  w-full max-w-lg h- bg-blue-100/10 backdrop-blur-sm border border-blue-100/10 shadow-lg shadow-blue-400/45
          p-10 rounded-4xl flex flex-col items-center gap-6
      transition-all duration-300 hover:-translate-y-1 px-15"
        > */}


        <div
          className="relative w-full max-w-lg 
          bg-white/10 backdrop-blur-xs
          border border-white/30
          shadow-2xl shadow-black
          p-10 py-15 rounded-3xl
          flex flex-col items-center gap-6
          transition-all duration-300 hover:-translate-y-1"
        >
        

          <h1 className="  text-xl whitespace-nowrap sm:text-3xl font-extrabold text-orange-700 text-center">
            🚆 Welcome to Rail-Sathi
          </h1>

          <p className="text-gray-800 text-center font-bold ">
            Your smart companion for railway booking
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full">
            {" "}
            <button
              onClick={() => navigate("/login")}
              className="bg-orange-600 text-white w-full  px-6 py-2 rounded-lg
              hover:bg-orange-700 hover:scale-105
              transition-all duration-300 shadow-md"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/Registration")}
              className="bg-orange-600 w-full  text-white px-6 py-2 rounded-lg
              hover:bg-orange-700 hover:scale-105
              transition-all duration-300 shadow-md"
            >
              Register
            </button>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default Home;
