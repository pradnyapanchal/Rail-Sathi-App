import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoTrain } from "react-icons/io5";
import { ImTicket } from "react-icons/im";
import { MdCancel, MdHistory } from "react-icons/md";

import React from "react";

const QuickBooking = () => {
  const navigate = useNavigate();

  const features = [
    { name: "Book Ticket", icon: <IoTrain size={20} />, path: "book-ticket" },
    {
      name: "Cancel Ticket",
      icon: <MdCancel size={20} />,
      path: "cancel-ticket",
    },

    {
      name: "Booking History",
      icon: <MdHistory size={20} />,
      path: "history",
    },
    { name: "Show Ticket", icon: <ImTicket size={20} />, path: "my-bookings" },
  ];

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-4 px-5 "
    >
      <div className="bg-white rounded-xl shadow-md  ">
        <div className="grid grid-cols-4  p-5 ">
          {features.map((item) => (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* <Link
    key={item.name}
    to={item.path}
    className="flex flex-col items-center cursor-pointer group"
  ></Link> */}

              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:scale-105">
                {item.icon}
              </div>

              <p className="text-xs text-gray-700 mt-2 text-center">
                {item.name}
              </p>
            </div>
            // </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default QuickBooking;

// const JourneyTicketFeature = () => {

//   return (
//    //   );
// };

// export default JourneyTicketFeature;

// // if (userNotLoggedIn) {
// //   navigate("/login");
// // }
