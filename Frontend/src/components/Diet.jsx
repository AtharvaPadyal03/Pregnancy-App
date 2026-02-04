import React from "react";
import DietInput from "./DietInput";
import Navbar from "./Navbar"

const Diet = () => {
  return (
    <div className="min-h-screen w-full bg-[#FFF5FA] pt-[110px] px-8">
      <Navbar/>
      
      <div className="mb-8 pt-10 w-full flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold text-purple-800 font-[Ubuntu]">
          Personalized Diet Planner🥗
        </h1>
        <p className="text-gray-600 mt-1">
          Select your trimester and allergies to generate a safe diet plan
        </p>
      </div>

     
      <div className="flex justify-center ">
        <DietInput />
      </div>

    </div>
  );
};

export default Diet;
