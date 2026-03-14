import { motion } from "framer-motion";
import { Link, Outlet } from "react-router-dom";
import { IoTrain } from "react-icons/io5";
import { ImTicket } from "react-icons/im";
import { MdCancel, MdHistory } from "react-icons/md";

const JourneyTicketFeature = () => {
  const features = [
    {
      name: "Cancel Ticket",
      icon: <MdCancel size={20} />,
      path: "journey/cancel-ticket",
    },
    {
      name: "Book Ticket",
      icon: <IoTrain size={20} />,
      path: "journey/book-ticket",
    },
    {
      name: "Booking History",
      icon: <MdHistory size={20} />,
      path: "journey/history",
    },
    {
      name: "Show Ticket",
      icon: <ImTicket size={20} />,
      path: "journey/my-bookings",
    },
  ];

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-2"
    >
      <div className="bg-white rounded-xl shadow-md">
        <div className="grid grid-cols-4 p-2">
          {features.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:scale-105">
                {item.icon}
              </div>

              <p className="text-xs text-gray-700 mt-2 text-center">
                {item.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <Outlet />
    </motion.div>
  );
};

export default JourneyTicketFeature;
