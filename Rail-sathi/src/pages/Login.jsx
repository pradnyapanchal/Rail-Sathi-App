import React from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Link } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/features");
    // navigate("/layout");
  };

  return (
    <div className="bg-red-600">
      <div className="min-h-screen w-full bg-[radial-gradient(circle,var(--color-orange-200),var(--color-orange-100),var(--color-orange-400))]  m-0 p-5   ">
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

        <div className="flex flex-col  items-center gap-6   ">
          <h1 className="text-lg sm:text-2xl md:text-2xl font-bold text-orange-700 text-center mt-15  ">
            {" "}
            🚆 Sign-in
          </h1>{" "}
          <p className="text-orange-900/80 text-center text-sm sm:text-lg md:text-xl  font-medium mt-10">
            Kindly submit your details through the form .
          </p>
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg   transition duration-300
            hover:-translate-y-0.5 flex hover:shadow-2xl
           bg-orange-200 flex-col gap-6  border-2 border-orange-400 
shadow-xl shadow-orange-300 p-8 rounded-4xl px-10 backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <label className="text-xs sm:text-sm md:text-base whitespace-nowrap">
                User ID :{" "}
              </label>
              <input
                type="text"
                className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400  cursor-pointer"
                placeholder="Enter your username"
                name=""
                id=""
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
              <label className="text-xs sm:text-sm md:text-base  ">
                Password:
              </label>
              <input
                type="password"
                name="name"
                placeholder="Enter your password"
                className="w-full border text-sm border-orange-400 bg-white  rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400  cursor-pointer"
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 ">
              <label className="text-xs sm:text-sm md:text-base">
                Contact:
              </label>
              <PhoneInput
                country={"in"}
                enableSearch={true}
                inputClass="!w-full !border text-sm !border-orange-400 !rounded-lg !py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400  cursor-pointer"
                containerClass="w-full"
              />
            </div>
            <div className="">
              <div className="flex justify-center underline  ">
                <Link
                  to="/forgot-password"
                  className="text-orange-800  cursor-pointer hover:underline text-sm  font-medium
                  "
                >
                  forgot your password
                </Link>{" "}
              </div>
            </div>

            <button
              type="submit"
              //   onClick={()=>navigate("/journey")}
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
    </div>
  );
};

export default Login;
