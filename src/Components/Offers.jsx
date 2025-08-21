"use client"
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap'
import React, { useRef } from 'react'

gsap.registerPlugin(useGSAP);
const Offers = () => {
    const offerSectionRef = useRef();
    const tl =useRef()
useGSAP(()=>{
       if (offerSectionRef.current) {
            gsap.timeline().from("h2", {
            x:-1000, 
                duration:20,
                repeat:-1,
                ease:"none", 
                delay:1, 
                    
        });
        }
},{scope:offerSectionRef})
  

    return (
        <div
            ref={offerSectionRef}
            className="bg-[#c29d3d] h-10 flex  justify-between gap-15 whitespace-nowrap items-center rounded-sm overflow-hidden px-10 py-5 shadow-2xl"
        >
            <h2 className="text-black text-center  font-bold py-4 ">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
            <h2 className="text-black text-center  font-bold py-4">
                OFFER : FLAT 50% OFF
            </h2>
        </div>
    );
}

export default Offers