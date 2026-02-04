import React from 'react'

const Waves = () => {
  return (
    <div className="relative w-full overflow-hidden bg-red-100">
          <img
            src="/images/waves.svg"
            alt="wave divider"
            className="w-full block"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FFF5FA]" />
    </div>
  )
}

export default Waves
