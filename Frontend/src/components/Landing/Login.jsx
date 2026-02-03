import React from "react";

const Login = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div className="w-2xl h-[500px] bg-[#FFD3FC] flex shadow-lg rounded-3xl">

        <div className="left h-full flex-[6] flex flex-col items-center justify-center gap-8">
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-xl font-bold">SignIn</h2>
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

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
              >
                SignIn
              </button>
            </form>
          </div>
        </div>

        <div className="right flex flex-[4] relative">
          <img src="/images/ladies.png" alt="" className="h-full right-0 absolute" />
        </div>

      </div>
    </div>
  );
};

export default Login;
