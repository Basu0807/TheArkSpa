"use client";
import Image from "next/image";
import Hero3Styles from "../Styles/Home.module.css";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
gsap.registerPlugin(ScrollTrigger,ScrollSmoother);
const SpaTreatment = () => {
  const Top1_2Treatment = useRef();
  const Top3_4Treatment = useRef();
  useGSAP(() => {
     gsap.from(Top1_2Treatment.current, {
      x: -200,
      duration: 2,
      opacity: 0,
      ease: "linear",
      scrollTrigger: {
        trigger: Top1_2Treatment.current,
        start: "top 90%",
        end: "top 40%",
        scrub: true,
      },
    
    });
    gsap.from(Top3_4Treatment.current, {
      x: 200,
      duration: 2,
      opacity: 0,
      ease: "linear",
      scrollTrigger: {
        trigger: Top3_4Treatment.current,
        start: "top 90%",
        end: "top 40%",
        scrub: true,  
      },
    });
    
  }, [Top1_2Treatment, Top3_4Treatment]);
  return (
    <section className="w-full md:h-[100vh] flex-row items-center justify-center text-center mb-10 ">
      <h2 className="text-5xl mb-5">
        Rejuvenating Spa Treatments Tailored for Ultimate Relaxation
      </h2>
      <div id="spa_treatment" className="md:flex-row flex flex-col items-center justify-between w-[100%] md:h-[80%] m-auto">
        <div ref={Top1_2Treatment} className=" flex flex-col justify-around items-center h-100">
          <div  className="flex-col items-start justify-between w-[60%] text-start flex-wrap">
            <h2 className="relative top-9 right-12 text-xl font-bold border w-9 h-9 rounded-full text-center pt-1">
              1
            </h2>
            <h2 className="text-2xl font-bold mb-3 whitespace-nowrap">
              Tranquil Massage Retreat
            </h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
              mi. Aliquam in hendrerit urna. Pellentesque sit amet.
            </p>
          </div>
          <div className="flex-col items-center justify-between w-[60%] text-start   ">
            <h2 className="relative top-9 right-12 text-xl font-bold border w-9 h-9 rounded-full text-center pt-1">
              2
            </h2>

            <h2 className="text-2xl font-bold mb-3 whitespace-nowrap">Aqua-Therapy Haven</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
              mi. Aliquam in hendrerit urna. Pellentesque sit amet.
            </p>
          </div>
        </div>
        <Image
          src="https://images.pexels.com/photos/19070293/pexels-photo-19070293.jpeg"
          alt="relaxing_image"
          height="100"
          width="200"
          className={Hero3Styles.Hero_Image}
        />
        <div  ref={Top3_4Treatment} className=" flex flex-col justify-around items-end h-100 text-start">
          <div className="flex-col items-center justify-between w-[80%] ">
            <h2 className="relative top-9 right-12 text-xl font-bold border w-9 h-9 rounded-full text-center pt-1 ">
              3
            </h2>

            <h2 className="text-2xl font-bold mb-3 whitespace-nowrap">
              Revitalizing Facial Elixirs
            </h2>
            <p className="">
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
              mi. Aliquam in hendrerit urna. Pellentesque sit amet.
            </p>
          </div>
          <div className="flex-col items-center justify-between w-[80%] ">
            <h2 className="relative top-9 right-12 text-xl font-bold border w-9 h-9 rounded-full text-center pt-1">
              4
            </h2>

            <h2 className="text-2xl font-bold mb-3 whitespace-nowrap">Glamorous Nail Retreat</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa
              mi. Aliquam in hendrerit urna. Pellentesque sit amet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaTreatment;
