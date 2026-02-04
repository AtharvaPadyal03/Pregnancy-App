import React from 'react'
import { useState } from 'react'
import Waves from './Waves'

const Features = () => {
  const [activeFeature,setActiveFeature] = useState(null)
    const featureDetails = {
      diet: {
        title: "Specialized Diet",
        image:'/images/salad.png',
        description:
          "AI-powered diet recommendations tailored to each trimester, allergies, and nutritional needs to ensure healthy pregnancy progression."
      },
      hospitals: {
        title: "Nearby Hospitals",
        image:'/images/hospital.png',
        description:
          "Find nearby maternity hospitals instantly using real-time location and Google Maps integration."
      },
      ebooks: {
        title: "E-Books",
        image:'/images/book.png',
        description:
          "Curated pregnancy guides and medical literature to educate mothers at every stage."
      },
      prediction: {
        title: "Prediction",
        image:'/images/ML.png',
        description:
          "AI-based health predictions to identify potential risks early and ensure timely care."
      },
      exercise: {
        title: "Personalized Exercise",
        image:'/images/exercise.png',
        description:
          "Safe, trimester-wise exercise recommendations approved by medical guidelines."
      },
      chatbot: {
        title: "Chat Bot",
        image:'/images/chatbot.png',
        description:
          "24/7 AI assistant to answer pregnancy-related questions instantly."
      }
    }
  return (
    <div className="features h-screen flex  mt-10">

          <div className="left h-full w-1/2 flex items-center justify-end">
              <div className='flex flex-col w-1/2 border-2 rounded-4xl overflow-hidden shadow-2xl'>
                <div className=' font-[Ubuntu] font-medium text-5xl italic py-3 w-full text-center bg-[#FFD3FC] '>Features</div>
                
                <div className='border font-[Ubuntu] font-medium text-xl italic w-full text-center flex flex-col gap-3 items-center'>
                    <div 
                      onClick={() => setActiveFeature("diet")}
                      className={`p-2 border w-5/6 cursor-pointer transition mt-5
                        ${activeFeature === "diet"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      Specialized Diet
                    </div>
                    <div 
                      onClick={() => setActiveFeature("hospitals")}
                      className={`p-2 border w-5/6 cursor-pointer transition
                        ${activeFeature === "hospitals"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      Near by Hospitals
                    </div>
                    <div 
                      onClick={() => setActiveFeature("ebooks")}
                      className={`p-2 border w-5/6 cursor-pointer transition
                        ${activeFeature === "ebooks"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      E books
                    </div>
                    <div 
                      onClick={() => setActiveFeature("prediction")}
                      className={`p-2 border w-5/6 cursor-pointer transition
                        ${activeFeature === "prediction"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      Prediction
                    </div>
                    <div
                      onClick={() => setActiveFeature("exercise")}
                      className={`p-2 border w-5/6 cursor-pointer transition
                        ${activeFeature === "exercise"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      Personalized Exercise
                    </div>
                    <div 
                      onClick={() => setActiveFeature("chatbot")}
                      className={`p-2 border w-5/6 cursor-pointer transition mb-5
                        ${activeFeature === "chatbot"
                          ? "bg-[#F37FCC] scale-105 text-white"
                          : "bg-[#E8C8F7] hover:bg-pink-300"}
                      `}
                    >
                      Chat Bot
                    </div>
                </div>
              </div>
          </div>

          <div className="left h-full w-1/2 flex items-center justify-center relative">
              {!activeFeature ? (
                
                <img
                  src="/images/stroller.png"
                  alt="Pregnancy Illustration"
                  className="w-3/4 transition-all duration-300"
                />
              ) : (
              
                <div className="w-2/3 border rounded-3xl overflow-hidden shadow-xl animate-fadeIn">
                  <div className='flex  bg-[#FFD3FC] w-full items-center justify-center py-2'>
                    <img src='/images/baby.png' alt="" className='h-[50px]' />
                    <div className="font-[Ubuntu] text-3xl font-bold italic">
                      {featureDetails[activeFeature].title}
                    </div>  
                  </div>
                  <div className='bg-white w-9/10 flex flex-col items-center justify-center mt-5 w-full'>
                      <img src={featureDetails[activeFeature].image} alt="" className='h-[60px]' />
                      <p className="font-[Ubuntu] text-lg w-7/8 text-center">
                        {featureDetails[activeFeature].description}
                      </p>
                  </div>
                  

                
                  <div className='w-full flex items-center justify-center bg-white mt-5 mb-1'>
                    <button
                      onClick={() => setActiveFeature(null)}
                      className=" px-5 py-2 bg-red-400 rounded-full font-[Ubuntu] font-medium hover:scale-105 transition"
                    >
                      Close
                    </button>
                  </div>

                </div>
              )}
            </div>

        </div>
  )
}

export default Features
