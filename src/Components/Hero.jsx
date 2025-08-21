import React from 'react'
import HeroStyles from "../Styles/Home.module.css"
const HeroSection = () => {
  return (
    <>
    <div id={HeroStyles.Hero_Section} className='min-h-50 bg-amber-50 md:min-h-100 ' >
      <h2 className='text-2xl font-bold sm:w-sm float-end mt-2 p-3 text-black opacity-80 text-end  md:text-5xl'>Discover tranquility and care at Ark Spa.</h2>
    </div>
    </>
  )
}

export default HeroSection