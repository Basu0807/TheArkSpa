"use client";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const Tetimonial_Section = () => {
  const ImageRef = useRef();
  const HeadingRef = useRef();

  useGSAP(() => {
    gsap.from(ImageRef.current, {
      x: 200,
      duration: 2,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ImageRef.current,
        start: "top 79%",
      },
    });
    gsap.from(HeadingRef.current, {
      x: -200,
      duration: 2,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: HeadingRef.current,
        start: "top 70%",
      },
    });
  }, [ImageRef, HeadingRef]);
  return (
    <section>
      <div className="text-gray-50 md:flex justify-around items-center w-[100%] rounded-lg shadow-lg p-5 mt-10 overflow-hidden">
        <div ref={HeadingRef} id="testimonial_heading" className=" w-full md:w-[40%]">
          <h2 className=" text-2xl md:text-5xl font-bold text-gray-200 md:leading-17 ">
            Immerse Yourself at Our World Class Spa Retreat
          </h2>
          <p className=" md:leading-7">
            where tranquility meets luxury in every detail. From the moment you
            arrive, you're enveloped in a serene atmosphere designed to melt
            away stress and restore your inner balance. Our expertly curated
            treatments, soothing ambiance, and personalized care create an
            unforgettable wellness experience. Whether you're seeking
            relaxation, rejuvenation, or a complete escape from the daily
            hustle, our spa retreat offers a sanctuary where your mind, body,
            and spirit can truly unwind.
          </p>
                 <a
          href="https://wa.me/919584885121?text=Hi%2C%20I%20would%20like%20to%20book%20a%20spa%20session.%20Please%20share%20the%20details."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type='button' className='p-3 bg-[#228e58] rounded text-gray-200 md:text-lg cursor-pointer mt-5 hover:bg-[#498148] hover:scale-115 transition-all duration-300'>
            Book on Whatsapp
          </button>
        </a>

        </div>
        <div ref={ImageRef} id="testimonial_image" className="flex p-5 mt-10">
          <Image
            src="https://images.pexels.com/photos/4599431/pexels-photo-4599431.jpeg"
            alt="Spa Image"
            width={350}
            height={200}
            className="rounded-lg shadow-lg absolute blur-[3px] w-auto"
          />
          <Image
            src="https://images.pexels.com/photos/4599431/pexels-photo-4599431.jpeg"
            alt="Spa Image"
            width={350}
            height={200}
            className="rounded shadow-2xl translate-x-10 translate-y-[-35px] w-auto"
          />
        </div>
      </div>
      <div className=" flex justify-around items-center mb-10 mt-10 text-gray-200 h-[150px] border-t border-b border-gray-700">
        <div className="md:flex flex-col justify-center items-center gap-5  md:p-10 border-r border-gray-700 text-center h-[80%] w-[30%] md:h-[50%]">
          <h2 className="text-2xl md:text-5xl font-bold">25+</h2>
        <p className="md:text-start">Years in the spa services</p>
        </div>
        <div className="md:flex flex-col justify-center items-center gap-5  md:p-10 border-r border-gray-700 text-center h-[80%]  w-[30%] md:h-[50%]">
          <h2 className="text-2xl md:text-5xl font-bold">350+</h2>
<p  className="md:text-start">Client Served</p>
        </div>
        <div className="md:flex flex-col justify-center items-center gap-5  md:p-10 text-center w-[30%] h-[80%] md:h-[50%]">
          <h2 className="md:text-5xl font-bold">99%</h2>

          <p className="md:text-start">Satisfactory Rate of Our Customers</p>
        </div>
      </div>
    </section>
  );
};

export default Tetimonial_Section;
