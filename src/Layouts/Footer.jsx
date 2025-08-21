import Link from 'next/link'
import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-black text-gray-200 py-10 mt-10 w-[95%] px-10' >
      <div className='md:flex justify-between gap-10 w-[90%] m-auto'>
        <div className='flex flex-col items-start justify-center gap-2 md:w-[30%]'>
                  <h1>The Ark Spa & Salon</h1>
        <p>Address: Malhar Mega Mall, Shop No 30 2nd Floor PU4, AB Rd, Scheme No 54, Indore, Madhya Pradesh 452010</p>
<p>Phone: 09584885121</p>
        </div>
      <div id='links' className='flex md:gap-10 justify-between text-gray-200'>
        <Link className="hover:text-[#1b915f]" href="/">Home</Link>
        <Link className="hover:text-[#1b915f]" href="/services">Services</Link>
        <Link className="hover:text-[#1b915f]" href="/about">About</Link>
        <Link className="hover:text-[#1b915f]" href="/contactus">Contact Us</Link>
      </div>
      <div>
        <h1 className='text-lg'>Follow Us</h1>
        <div className='flex gap-4 mt-2'>
          <Link href="https://www.facebook.com/TheArkSpaAndSalon" target="_blank">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1024px-Facebook_Logo_%282019%29.png" alt="Facebook" className='w-6 h-6' />
          </Link>
          <Link href="https://www.instagram.com/thearkspaandsalon/" target="_blank">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className='w-6 h-6' />
          </Link>
        </div>
      </div>
      </div>
<div className='flex flex-col items-center justify-center gap-2 mt-5'>
        <p className='text-sm'>Copyright ©{currentYear}</p>
      <p className='text-sm'>The Ark Spa & Salon. All rights reserved.</p>

</div>


    </footer>
  )
}

export default Footer