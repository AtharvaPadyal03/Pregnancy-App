  import React from 'react'
  
  import Navbar from '../Navbar'
  import NavbarWithOutLogin from '../NavbarWithoutLongIn'
  import Features from './Features'
  import Sliding from './Sliding'
  import Contact from './Contact'
  import Waves from './Waves'
  const Landing = () => {

    

    return (
      <div className="pt-40 bg-[#FFF5FA]">
        <Navbar />
        <div className=' hero flex justify-center flex-col items-center'>

          <div className="w-[400px] h-[40px] bg-[#FFD3FC] flex rounded-full items-center p-2">
            <img src="/images/baby.png" alt="" className='h-[35px]'/>
            <p className='font-[Ubuntu] text-lg font-medium italic'>Trust worthy companion for your journey</p>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <div className="w-[700px] flex ml-20  items-center">
              <img src="/images/landing.png" alt="" />
            </div>
            <div className='font-[Ubuntu] text-xl w-[600px] font-medium text-center'>
                <p>Mom’s Companion is an intelligent pregnancy support app that guides mothers through every trimester.</p>
                <p>It offers personalized diet, exercise, and wellness recommendations powered by AI and real-time location insights.</p>
            </div>
          </div>
        </div>
        <Waves/>
        <div>
          <Features/>
        </div>
        <Waves/>
        <div className="details">
              <Sliding/>
        </div>
        <Waves/>
        <div className="contact">
              <Contact/>
        </div>
        <Waves/>
      </div>
    )
  }

  export default Landing
