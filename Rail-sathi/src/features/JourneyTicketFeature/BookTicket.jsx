import React, { useState } from "react";

const BookTicket = () => {
  // console.log("rendered BookTicket");

  const [selected, setSelected] = useState("");

  return (
    <div className="w-full px-5 pt-2 flex flex-col items-center">
      {" "}
      <h3 className="text-xl font-semibold text-center text-orange-700 mb-3">
        Normal Ticket Booking
      </h3>
      <div className="grid md:grid-cols-2 gap-4 text-gray-600">
        <label
          className={`cursor-pointer border rounded-xl p-6 flex flex-col gap-4 transition-all
            ${
              selected === "paperless" ?
                "border-orange-500 bg-orange-100"
              : "border-gray-400 bg-blue-50"
            }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Book & Ticket (Paperless)</h3>

            <input
              type="radio"
              name="ticketType"
              onChange={() => setSelected("paperless")}
            />
          </div>

          <p className="text-xs text-gray-600">
            You will receive your ticket digitally . No printing required.
            Simply show the ticket on your Rail-Sathi app during travel.
          </p>
        </label>

        <label
          className={`cursor-pointer border  rounded-xl p-6 flex flex-col  transition-all
            ${
              selected === "paper" ?
                "border-orange-500 bg-orange-100"
              : "border-gray-400 bg-blue-50"
            }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Book & Ticket (Paper)</h3>

            <input
              type="radio"
              name="ticketType"
              // checked={selected === "paper"}
              onChange={() => setSelected("paper")}
            />
          </div>

          <p className="text-xs text-gray-600">
            A physical ticket will be issued for your journey. Please collect
            the ticket from the station counter before boarding the train.
          </p>
        </label>
      </div>
      {/* Proceed Button */}
      <div className="flex justify-center mt-2 sm:mt-4">
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-1 rounded-lg font-semibold shadow-md transition">
          Proceed
        </button>
      </div>
    </div>
  );
};

export default BookTicket;
