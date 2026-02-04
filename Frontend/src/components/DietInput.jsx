import React, { useState } from "react";

const DietInput = () => {
  const [trimester, setTrimester] = useState("First");
  const [allergies, setAllergies] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [customAllergy, setCustomAllergy] = useState("");

  const allergyList = ["Milk", "Nuts", "Eggs", "Gluten", "Soy", "Seafood"];

  const toggleAllergy = (item) => {
    setAllergies((prev) =>
      prev.includes(item)
        ? prev.filter((a) => a !== item)
        : [...prev, item]
    );
  };

  const addCustomAllergy = () => {
    const trimmed = customAllergy.trim();
    if (trimmed && !allergies.includes(trimmed)) {
      setAllergies([...allergies, trimmed]);
    }
    setCustomAllergy("");
    setShowInput(false);
  };

  const handleGenerate = () => {
    console.log("Trimester:", trimester);
    console.log("Allergies:", allergies);
  };

  return (
    <div
      className="w-full max-w-xl bg-[#FFD3FC]/40 backdrop-blur-md
                 rounded-2xl shadow-lg p-6"
    >

      <p className="font-semibold text-lg mb-2">
        Select Trimester
      </p>

      <div className="flex gap-3 mb-6">
        {["First", "Second", "Third"].map((t) => (
          <button
            key={t}
            onClick={() => setTrimester(t)}
            className={`px-4 py-2 rounded-full transition-all duration-300
              ${
                trimester === t
                  ? "bg-[#F37FCC] text-white"
                  : "bg-white text-purple-800"
              }`}
          >
            {t} Trimester
          </button>
        ))}
      </div>

      
      <div className="flex items-center justify-between mb-2">
        <p className="font-semibold text-lg">
          Select Allergies
        </p>

        <button
            onClick={() => setShowInput(!showInput)}
            className="flex items-center gap-1 font-medium
                        hover:transition"
            >
            <span className="text-xl">
                {showInput ? "✕" : "＋"}
            </span>
            {showInput ? "Close" : "Add"}
        </button>

      </div>

      
      {showInput && (
        <input
          type="text"
          value={customAllergy}
          onChange={(e) => setCustomAllergy(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addCustomAllergy()}
          placeholder="Enter allergy"
          className="w-full mb-4 px-4 py-2 rounded-xl
                     border border-purple-300
                     focus:outline-none focus:ring-2
                     focus:ring-purple-400"
        />
      )}

     
      <div className="flex flex-wrap gap-3 mb-6">
        {allergyList.map((item) => (
          <button
            key={item}
            onClick={() => toggleAllergy(item)}
            className={`px-4 py-1 rounded-full border transition-all duration-300
              ${
                allergies.includes(item)
                  ? "bg-[#F37FCC] text-white border-[#F37FCC]"
                  : "bg-white text-purple-700 border-purple-200"
              }`}
          >
            {item}
          </button>
        ))}

       
        {allergies
          .filter((a) => !allergyList.includes(a))
          .map((item) => (
            <span
              key={item}
              className="px-4 py-1 rounded-full bg-purple-600 text-white"
            >
              {item}
            </span>
          ))}
      </div>

      
      <button
        onClick={handleGenerate}
        className="w-full bg-[#E8C8F7] text-white py-3
                   rounded-xl font-semibold
                   hover:bg-purple-800 transition-all duration-300"
      >
        Generate Diet Plan
      </button>
    </div>
  );
};

export default DietInput;
