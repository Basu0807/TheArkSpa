"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import Offers from '../Components/Offers'
import { usePathname } from 'next/navigation'
import { GiHamburgerMenu } from "react-icons/gi";

const NavBar = () => {
  const[SlideBar,setSlideBar]=useState(false)
  const navRef = useRef();
  const slideRef = useRef();
  const pathname=usePathname()
 const linkStyle = (path) =>
    pathname === path ? "text-[#1b915f]" : "text-gray-200 hover:text-[#1b915f]";

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from("#brand_name", {
          x: -100,
          opacity: 0,
          duration: 0.8,
          ease: 'linear',          
        })
        gsap.from("#links a, #links button", {
          x: 300,
          opacity: 0,
          duration: 0.5 ,
          ease: 'linear',
          stagger: 0.1,
        });
    }, navRef);

    return () => ctx.revert();
  }, { scope: [navRef,slideRef] });

  return (
    <>
    {/* <Offers/> */}
    <nav ref={navRef} className='flex justify-between m-auto py-10 px-5 h-20 items-center border-b border-gray-700 bg-black sticky top-0 z-50 overflow-hidden'>
      <div id="brand_name" className='flex gap-4 items-center'>
        {/* Logo (optional) */}
        <Image
          className='w-15 h-15 rounded-full'
          height={100}
          width={100}
          src="https://img4.nbstatic.in/tr:w-500/625ff5ab6f487a000c0f5ec4.jpg"
          alt="logo"
        />
        <div className='  sm:block'>
          <h1 className=' text-lg font-bold md:text-3xl text-[#c29d3d]'>The Ark Spa & Salon</h1>
          <p className='hidden md:block text-sm text-[#c29d3d]'>Experience relaxation and rejuvenation like never before</p>
        </div>
      </div>

      <div id='links' className=' hidden lg:flex gap-8 items-center justify-between text-gray-200'>
        <Link className={linkStyle("/")} href="/">Home</Link>
        <Link className={linkStyle("/services")} href="/services">Services</Link>
        <Link className={linkStyle("/about")} href="/about">About</Link>
        <Link className={linkStyle("/contactus")} href="/contactus">Contact Us</Link>
        <a
          href="https://wa.me/919584885121?text=Hi%2C%20I%20would%20like%20to%20book%20a%20spa%20session.%20Please%20share%20the%20details."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type='button' className='p-3 bg-[#228e58] rounded text-gray-200 cursor-pointer hover:bg-[#498148]'>
            Book on Whatsapp
          </button>
        </a>
      </div>
      <GiHamburgerMenu onClick={()=>setSlideBar(!SlideBar)} className='lg:hidden md:text-3xl text-amber-50 text-2xl cursor-pointer'/>
    </nav>
     {SlideBar&& <div ref={slideRef} className='SlideBar lg:hidden  bg-black w-full flex-row items-center justify-between text-center sticky top-20 z-50 py-3'>
          <div><Link className={linkStyle("/")} href="/"onClick={()=>setSlideBar(false)}>Home</Link></div>
        <div><Link className={linkStyle("/services")} href="/services" onClick={()=>setSlideBar(false)}>Services</Link></div>
        <div><Link className={linkStyle("/aboutus")} href="/about"onClick={()=>setSlideBar(false)}>About</Link></div>
        <div><Link className={linkStyle("/contactus")} href="/contactus"onClick={()=>setSlideBar(false)}>Contact Us</Link></div>
</div>}

    </>
  );
}

export default NavBar;
