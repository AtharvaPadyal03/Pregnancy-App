import React from "react";

const SignUp = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div className="w-2xl h-[500px] bg-[#FFD3FC] flex shadow-lg">
        <div className="left h-full w-1/2 flex flex-col items-center justify-center gap-8">
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-xl font-bold">SignUp</h2>
            <p className="text-sm">Welcome to MomsCompanion</p>
          </div>
          <div>
            <form className="space-y-3 flex flex-col">
              <input
                type="text"
                placeholder="Username"
                className="w-2xs px-4 py-2 rounded-md outline-none border border-gray-300 focus:border-black"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-l px-4 py-2 rounded-md outline-none border border-gray-300 focus:border-black"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-l px-4 py-2 rounded-md outline-none border border-gray-300 focus:border-black"
              />

              <input
                type="password"
                placeholder="ConfirmPassword"
                className="w-l px-4 py-2 rounded-md outline-none border border-gray-300 focus:border-black"
              />

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
        <div className="right w-1/2 flex items-center">
          <img src="/images/family_1.png" alt="" className="h-[400px]" />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
