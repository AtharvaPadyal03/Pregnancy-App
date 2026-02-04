import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="fixed top-10 left-1/2 -translate-x-1/2 w-full flex justify-center z-50">
      <div
        className="h-[50px] w-3/4 
                   bg-[#FFD3FC]/40 backdrop-blur-md
                   border border-purple-300/20
                   flex items-center rounded-full
                   shadow-lg px-6"
      >
        <ul className="flex items-center justify-between w-full font-[Ubuntu] text-xl font-semibold italic">
          
          {/* LEFT LINKS */}
          <div className="flex gap-6">
            <Link to='/landing' className="bg-purple-200/10 px-4 rounded-full text-black hover:bg-[#F37FCC] hover:text-purple-900 transition-all duration-300">
              Home
            </Link>
            <Link to="/hospital" className="bg-purple-200/10 px-4 rounded-full text-black hover:bg-[#F37FCC] hover:text-purple-900 transition-all duration-300">
              Hospitals
            </Link>
            <Link to="/books" className="bg-purple-200/10 px-4 rounded-full text-black hover:bg-[#F37FCC] hover:text-purple-900 transition-all duration-300">
              Books
            </Link>
            <Link to="/analysis" className="bg-purple-200/10 px-4 rounded-full text-black hover:bg-[#F37FCC] hover:text-purple-900 transition-all duration-300">
              Analysis
            </Link>
            <Link to="/diet" className="bg-purple-200/10 px-4 rounded-full text-black hover:bg-[#F37FCC] hover:text-purple-900 transition-all duration-300">
              Diet
            </Link>
          </div>

          {/* RIGHT PROFILE */}
          <li
            className="bg-purple-200/10 p-1 rounded-full 
                       hover:bg-[#F37FCC] 
                       transition-all duration-300 
                       flex items-center justify-center"
          >
            <img
              src="/images/baby.png"
              alt="Profile"
              className="h-9 w-9 rounded-full object-cover border-2 border-white"
            />
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
