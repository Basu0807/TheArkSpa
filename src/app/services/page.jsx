"use client"
import services from "./services";
import Image from "next/image";
import ServiceStyle from "../../Styles/Services.module.css";
import Schedule from "@/Components/Schedule";
import { useState } from "react";
const ServicesPage = () => {

  const [masssagename,setmasssagename]=useState("")
  const getMassageName=(name)=>{
setmasssagename(name)
  }
  const groupedServices = services.reduce((acc, service) => {
  if (!acc[service.category]) {
    acc[service.category] = [];
  }
  acc[service.category].push(service);
  return acc;
}, {});
const uniqueServices = Array.from(
  new Map(services.map(service => [service.category, service])).values()
);


  return (
    <section className="Service_Page min-h-screen w-[95%] m-auto mt-5 text-gray-200 overflow-hidden px-10">
      <div className=" flex flex-col justify-center items-center m-auto md:min-h-[60vh] text-center rounded-lg shadow-xl">
        <h1 className=" text-4xl md:text-7xl mb-5 font-bold">Our Services</h1>
        <p className="w-full md:w-[50%]">
          Indulge in a range of rejuvenating treatments designed to restore your
          body, mind, and spirit. At Ark Spa, each service is thoughtfully
          crafted to deliver a deeply relaxing and personalized experience.
        </p>
      </div>
      <div className="text-center mt-10 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl mb-5 font-bold">
          Discover Our Range of Rejuvenating Spa Services
        </h1>
        <p className="text-base">
          Whether you’re looking for a soothing massage, revitalizing facial, or
          a complete wellness ritual — your journey to serenity begins here.
        </p>
      </div>
                    <h1 className="text-2xl text-center md:text-4xl font-bold my-10 "> Our Top Categories</h1>

      <div className="md:flex justify-between gap-6 mb-12 items-center">
        {uniqueServices?.map((item, index) => {
          return (
            <div
              id={ServiceStyle.massage_card}
              key={index}
              className="w-full md:w-[48%] sm-[30%] md:h-80 flex  flex-col p-4 gap-3 rounded-lg shadow-2xl "
            >
              <Image
                src={item.image}
                alt="massage_img"
                width={400}
                height={300}
                className="w-full aspect-[4/3] object-cover rounded-md"
                id={ServiceStyle.massage_img}
              />
              <div>
              <h1 className=" font-bold text-4xl h-20 text-center ">{item.category}</h1>
              {/* <p>{item.description}</p> */}

              </div>
            </div>
          );
        })}
      </div>
{Object.entries(groupedServices).map(([category, items]) => (
  <div key={category} className="mt-15">
    <h2 className=" text-3xl md:text-5xl font-bold mb-5 border-y-1 py-5">{category}</h2>
    <div className="flex justify-between flex-wrap gap-10 items-center">
      {items.map((item, index) => (
        <div
          id={ServiceStyle.massage_card}
          key={index}
          className="h-30 w-[100%] md:w-[48%] md:h-50 flex justify-between gap-5 mb-10 rounded-2xl shadow-2xl"
        >
          <Image
            src={item.image}
            alt="massage_img"
            width={100} 
            height={100}
            id={ServiceStyle.massagetype_img}
            className="rounded-l-2xl object-cover"
          />
          <div className="w-[60%] h-[100%] md:py-3 flex flex-col justify-between ">
            <h1 className=" whitespace-normal leading-4 md:text-2xl font-bold  md:whitespace-nowrap pr-3">{item.name}</h1>
            <p className=" text-sm md:mt-2 md:font-semibold text-green-600">
              From ₹{Math.min(...item.price)}
            </p>
            <p className="h-[20%] overflow-hidden text-sm text-ellipsis md:line-clamp-4 pr-3">
              {item.description}
            </p>
                    <a
          href={`https://wa.me/919584885121?text=Hi%2C%20I%20would%20like%20to%20book%20a%20${masssagename}%20session.%20Please%20share%20the%20details.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type='button' onClick={()=>getMassageName(item.name)} className='text-[10px] px-3 h-8 sm:w-auto md:text-[15px] md:h-12 bg-[#228e58] rounded text-gray-200 cursor-pointer hover:bg-[#498148]'>
            Book on Whatsapp
          </button>
        </a>

          </div>
          
        </div>
      ))}
    </div>
  </div>
))}
      <Schedule />
    </section>
  );
};

export default ServicesPage;
