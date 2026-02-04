import React from "react";

const Contact = () => {
  return (
    <div className="h-screen flex justify-center items-center bg-[#FFF5FA]">
      <div className="h-9/10 w-5/6 bg-[#FFD3FC] rounded-2xl flex shadow-xl">

      
        <div className="left w-1/2 h-full flex items-center justify-center">
          <form
            className="border-2 border-white/30 bg-white/90 
                       flex flex-col gap-4 
                       w-4/5 max-w-md
                       p-8 rounded-2xl shadow-lg "
          >
            <h2 className="text-2xl font-semibold text-center text-[#A83DFF] mb-4">
              Any Doubts?
            </h2>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="bg-gray-100 px-4 py-2 rounded-lg 
                           focus:outline-none focus:ring-2 
                           focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-100 px-4 py-2 rounded-lg 
                           focus:outline-none focus:ring-2 
                           focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Your Doubt
              </label>
              <textarea
                rows="4"
                placeholder="Write your doubt here..."
                className="bg-gray-100 px-4 py-2 rounded-lg 
                           resize-none focus:outline-none 
                           focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button
              type="submit"
              className="mt-4 bg-blue-600 text-white 
                         py-2 rounded-lg font-medium 
                         hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>

       
        <div className="right w-5/8 h-full flex items-center justify-center">
          <img
            src="/images/contactUs.png"
            alt="Contact Us"
            className="w-3/4 max-h-full object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default Contact;
