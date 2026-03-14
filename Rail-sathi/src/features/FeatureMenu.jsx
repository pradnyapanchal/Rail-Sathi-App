// // const FeatureMenu = () => {
// //   const [active, setActive] = useState("Journey");

// //   const menuItems = [
// //     "Journey",
// //     "QR Booking",
// //     "Quick Booking",
// //     "Platform",
// //     "Season",
// //   ];

// //   return (
// //     <div className="bg-white shadow-sm">
// //       <div className="flex justify-between px-4 py-3 gap-10">
// //         {menuItems.map((item) => (
// //           <div
// //             key={item}
// //             onClick={() => setActive(item)}
// //             className="flex flex-col items-center flex-1 cursor-pointer "
// //           >
// //             <div
// //               className={`
// //                 w-12 h-12 sm:w-14 sm:h-14
// //                 rounded-full
// //                 flex items-center justify-center
// //                 transition-all duration-300
// //                 ${
// //                   active === item ?
// //                     "bg-orange-500 scale-105 shadow-md"
// //                   : "bg-orange-100"
// //                 }
// //               `}
// //             >
// //               {/* <span className="text-white text-sm font-bold">{item[0]}</span> */}
// //               <span className="text-white text-sm font-bold">
// //                 {" "}
// //                 <IoTrain />{" "}
// //               </span>
// //               <span className="text-white text-sm font-bold">
// //                 {" "}
// //                 <ImTicket />
// //               </span>
// //               <span className="text-white text-sm font-bold">
// //                 {" "}
// //                 <LuNotebookTabs />{" "}
// //               </span>
// //               <span className="text-white text-sm font-bold">
// //                 {" "}
// //                 <IoTrain />{" "}
// //               </span>
// //             </div>

// //             {/* Label */}
// //             <p
// //               className={`
// //                 mt-2 text-[10px] sm:text-xs text-center transition-all
// //                 ${
// //                   active === item ?
// //                     "text-orange-600 font-semibold"
// //                   : "text-gray-600"
// //                 }
// //               `}
// //             >
// //               {item}
// //             </p>
// //           </div>
// //         ))}

// import { useState } from "react";
// import { IoTrain } from "react-icons/io5";
// import { ImTicket } from "react-icons/im";
// import { LuNotebookTabs } from "react-icons/lu";
// import { AnimatePresence } from "framer-motion";
// import JourneyTicketFeauture from "./JourneyTicketFeature/JourneyTicketFeature";
// import QuickBooking from "./QuickBooking/QuickBooking";
// import { Outlet } from "react-router-dom";

// const FeatureMenu = () => {
//   const [active, setActive] = useState(null);

//   const menuItems = [
//     { name: "Journey Ticket", icon: <IoTrain size={20} /> },
//     { name: "Quick Booking", icon: <LuNotebookTabs size={22} /> },
//     { name: "Platform Ticket", icon: <IoTrain size={22} /> },
//     { name: "Season Ticket", icon: <ImTicket size={22} /> },
//   ];

//   return (
//     <>
//       <div className="bg-white shadow-sm ">
//         <div className="flex justify-between px-4 py-3 gap-4">
//           {menuItems.map((item) => (
//             <div
//               key={item.name}
//               onClick={() => setActive(item.name)}
//               className="flex flex-col items-center flex-1 cursor-pointer"
//             >
//               <div
//                 className={`
//                   w-12 h-12 sm:w-14 sm:h-14
//                   rounded-full
//                   flex items-center justify-center
//                   transition-all duration-300
//                   ${
//                     active === item.name ?
//                       "bg-orange-500 scale-105 shadow-md text-white"
//                     : "bg-orange-100 text-orange-600"
//                   }
//                 `}
//               >
//                 {item.icon}
//               </div>

//               <p
//                 className={`
//                   mt-2 text-[10px] sm:text-xs text-center transition-all
//                   ${
//                     active === item.name ?
//                       "text-orange-600 font-semibold"
//                     : "text-gray-600"
//                   }
//                 `}
//               >
//                 {item.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//       <AnimatePresence mode="wait">
//         {active === "Journey Ticket" && <JourneyTicketFeauture key="journey" />}

//         {active === "Quick Booking" && <QuickBooking key="qr" />}
//       </AnimatePresence>{" "}
//       {/* <Outlet/> */}
//     </>
//   );
// };

// export default FeatureMenu;

import { Link } from "react-router-dom";
import { IoTrain } from "react-icons/io5";
import { ImTicket } from "react-icons/im";
import { LuNotebookTabs } from "react-icons/lu";

const FeatureMenu = () => {
  const menuItems = [
    {
      name: "Journey Ticket",
      icon: <IoTrain size={20} />,
      path: "/features/journey",
    },
    {
      name: "Quick Booking",
      icon: <LuNotebookTabs size={20} />,
      path: "/features/qr",
    },
    {
      name: "Platform Ticket",
      icon: <IoTrain size={20} />,
      path: "/features/platform",
    },
    {
      name: "Season Ticket",
      icon: <ImTicket size={20} />,
      path: "/features/season",
    },
  ];

  return (
    <div className="bg-white shadow-sm ">
      <div className="flex justify-between  px-2 py-2 gap-2 ">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex flex-col items-center flex-1 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-orange-100 text-orange-600 transition-all duration-300 hover:bg-orange-500 hover:text-white group-hover:scale-105">
              {item.icon}
            </div>
            <p className="mt-2 text-xs text-gray-600 text-center">
              {item.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FeatureMenu;

// useState navigation
// +
// React Router navigation
