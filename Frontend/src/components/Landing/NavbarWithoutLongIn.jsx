import React from 'react'

const Navbar = () => {
  return (
    <div className="fixed top-10 left-1/2 -translate-x-1/2 w-full flex justify-center z-50">
  <div
    className="h-[50px] w-3/4 
               bg-[#FFD3FC]/40 backdrop-blur-md
               border border-purple-300/20
               top-5 flex justify-center items-center rounded-full
               shadow-lg"
  >
    <ul className="flex justify-evenly w-full font-[Ubuntu] text-xl font-semibold italic">
      <li className="bg-purple-200/10 px-4 rounded-full text-black 
                     hover:bg-[#F37FCC] hover:text-purple-900 
                     transition-all duration-300">
        Home
      </li>
      <li className="bg-purple-200/10 px-4 rounded-full text-black 
                     hover:bg-[#F37FCC] hover:text-purple-900 
                     transition-all duration-300">
        Hospitals
      </li>
      <li className="bg-purple-200/10 px-4 rounded-full text-black 
                     hover:bg-[#F37FCC] hover:text-purple-900 
                     transition-all duration-300">
        Books
      </li>
      <li className="bg-purple-200/10 px-4 rounded-full text-black 
                     hover:bg-[#F37FCC] hover:text-purple-900 
                     transition-all duration-300">
        Login
      </li>
      <li className="bg-purple-200/10 px-4 rounded-full text-black 
                     hover:bg-[#F37FCC] hover:text-purple-900 
                     transition-all duration-300">
        Register
      </li>
    </ul>
  </div>
</div>

  )
}

export default Navbar
