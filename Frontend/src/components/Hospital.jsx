import React from "react";
import Navbar from "./Navbar";
import { useState } from "react";

const Hospital = () => {
  const [selectHospital,setSelectHospital] = useState(null);
  const hospitalMap = [
    {
      id: 1,
      name: "City Maternity Hospital",
      address: "MG Road, Pune",
      lat: 18.5204,
      lng: 73.8567,
    },
    {
      id: 2,
      name: "Mother Care Clinic",
      address: "Baner, Pune",
      lat: 18.5590,
      lng: 73.7890,
    },
    {
      id: 3,
      name: "Blossom Women & Child Hospital",
      address: "Aundh, Pune",
      lat: 18.5603,
      lng: 73.8077,
    },
    {
      id: 4,
      name: "Sanjeevani Maternity Centre",
      address: "Kothrud, Pune",
      lat: 18.5074,
      lng: 73.8077,
    },
    {
      id: 5,
      name: "Lotus Mother & Baby Care",
      address: "Hadapsar, Pune",
      lat: 18.5089,
      lng: 73.9260,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#FFD3FC]/40 backdrop-blur-md">
      <Navbar />

      <div className="flex flex-col items-center w-full pt-[120px] pb-20">
      
        <div className="text-center flex flex-col gap-5 pb-10">
          <div>
            <p className="font-[Ubuntu] text-xl font-semibold">
              Find Nearby Maternity Hospitals
            </p>
            <p className="font-[Ubuntu] text-lg">
              Enter your location to find the best hospital for maternal care.
            </p>
          </div>

          <form>
            <input
              type="text"
              name="location"
              placeholder="Enter your location"
              className="bg-white px-4 py-2 rounded-xl w-80
                         focus:outline-none focus:ring-2
                         focus:ring-purple-400"
            />
          </form>

          <div className="flex flex-col gap-5">
            {
                hospitalMap.map((h)=>(
                  <div 
                    key={h.id}
                    className={`
                    ${
                       selectHospital?.id == h.id ?
                      " bg-purple-200 border-2 border-purple-600 ":"bg-white hover:bg-pink-200 hover:border-1 "
                    }
                    p-2 rounded-xl flex justify-between items-center`} 
                    onClick={()=>setSelectHospital(h)}
                  >
                    <p className="font-semibold">{h.name}</p>
                    <p className="text-sm text-gray-600">{h.address}</p>
                  </div>
                ))
            }
          
          </div>
        </div>

      
        <div className="min-h-[500px] bg-red-500 w-3/4 rounded-xl">
      
        </div>

      </div>
    </div>
  );
};

export default Hospital;
