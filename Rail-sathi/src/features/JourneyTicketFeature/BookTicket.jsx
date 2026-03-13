import React, { useState } from "react";

const BookTicket = () => {
  console.log("rendered BookTicket");

  const [selected, setSelected] = useState("paperless");

  return (
    <div className="bg-red-500 min-h-screen text-white p-4 flex flex-col items-center">
      {/* Header */}
      <div className="bg-blue-900 w-full py-4 text-center text-lg font-semibold rounded">
        Normal Booking
      </div>

      {/* Ticket Options */}
      <div className="flex flex-col md:flex-row justify-center items-start md:items-stretch gap-4 mt-6 w-full max-w-4xl">
        {/* Option Buttons */}
        <div className="flex flex-col gap-4 flex-1">
          <label
            className={`cursor-pointer rounded-lg p-4 text-center transition-all duration-300 ${
              selected === "paperless" ? "bg-green-700" : "bg-green-900"
            }`}
          >
            <input
              type="radio"
              name="bookTicket"
              value="paperless"
              className="mr-2"
              checked={selected === "paperless"}
              onChange={() => setSelected("paperless")}
            />
            Book & Ticket (Paperless)
          </label>

          <label
            className={`cursor-pointer rounded-lg p-4 text-center transition-all duration-300 ${
              selected === "paper" ? "bg-green-700" : "bg-blue-100"
            }`}
          >
            <input
              type="radio"
              name="bookTicket"
              value="paper"
              className="mr-2"
              checked={selected === "paper"}
              onChange={() => setSelected("paper")}
            />
            Book & Ticket (Paper)
          </label>
        </div>

        {/* Descriptions */}
        <div className="flex flex-col gap-4 flex-1">
          <div
            className={`p-4 rounded-lg transition-all duration-300 ${
              selected === "paperless" ?
                "bg-yellow-300 text-black"
              : "bg-yellow-100 text-gray-700"
            }`}
          >
            Description for paperless ticket: You will receive an e-ticket via
            email or SMS. No printing required.
          </div>
          <div
            className={`p-4 rounded-lg transition-all duration-300 ${
              selected === "paper" ?
                "bg-yellow-300 text-black"
              : "bg-white text-gray-700"
            }`}
          >
            Description for paper ticket: A physical ticket will be issued. Pick
            it up at the counter before travel.
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6 w-full max-w-4xl flex justify-center">
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded shadow-md transition duration-300">
          Proceed
        </button>
      </div>
    </div>
  );
};

export default BookTicket;
