import React from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
const Registration = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen  mx-auto w-full bg-[radial-gradient(circle,var(--color-orange-200),var(--color-orange-100),var(--color-orange-400))]  m-0 p-4   ">
      <div className="max-w-7xl mx-auto w-full p-4">
        <button
          className="font-bold bg-orange-700 flex gap-2 sm:flex-row sm:gap-2.5 overflow-hidden items-center w-fit px-3 py-1.5 text-white  rounded-lg
             hover:bg-orange-600 transition shadow-md
             text-xs sm:text-sm md:text-base cursor-pointer"
          onClick={() => {
            navigate(-1);
          }}
        >
          {/* onClick={() => navigate("/")} */}
          <div>
            <IoArrowBackCircleSharp className="text-2xl  text-white" />
          </div>
          <h3>BACK</h3>
        </button>
      </div>

      <div className="flex flex-col  items-center gap-3 sm:gap-5   ">
        <h1 className="text-lg sm:text-2xl md:text-2xl font-bold text-orange-700 text-center mt-5 ">
          {" "}
          🚆 Sign-up
        </h1>{" "}
        <p className="text-orange-900/80 text-center text-sm sm:text-lg md:text-xl font-medium ">
          Kindly submit your details through the form .
        </p>
        <form
          // onSubmit={handleSubmit}
          className="w-full max-w-lg   transition duration-300
            hover:-translate-y-0.5 flex hover:shadow-2xl
           bg-orange-200 flex-col gap-3 sm:gap-5  border-2 border-orange-400 
shadow-xl shadow-orange-300 p-8 rounded-4xl px-10 backdrop-blur-sm "
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
            <label className="text-xs sm:text-sm md:text-base w-1/6 ">
              Name:
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2  ">
            <label className="text-xs sm:text-sm md:text-base w-1/6">
              Contact:
            </label>
            <PhoneInput
              country={"in"}
              enableSearch={true}
              inputClass="!w-full !border !border-orange-400 !rounded-lg !py-2"
              containerClass="w-full"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
            <label className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 w-1/6">
              Email:
            </label>
            <input
              type="email"
              name="name"
              placeholder="Example@gmail.com"
              className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
              required
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
            <label className="text-xs sm:text-sm md:text-base w-1/6 ">
              User ID:
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your username"
              className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
            <label className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 w-1/6">
              Password:
            </label>
            <input
              type="password"
              name="name"
              placeholder="create a password."
              className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
              required
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
            <label className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 w-1/6">
              Confirm password:
            </label>
            <input
              type="password"
              name="name"
              placeholder="confirm your password"
              className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
              required
            />
          </div>

          <button
            type="submit"
            //   disabled={loading}
            className={`bg-orange-600 text-white text-sm
hover:bg-orange-700 cursor-pointer
transition-all py-2 rounded-lg font-semibold shadow-md`}
          >
            submit
            {/* {loading ? "Sending..." : "Send Message"} */}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
