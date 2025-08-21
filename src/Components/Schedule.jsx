import React from 'react'
import AboutStyle from "../Styles/About.module.css";

const Schedule = () => {
  return (
      <div
        id={AboutStyle.ScheduleImage}
        className="flex flex-col items-center justify-center mt-10 py-2 h-[40vh] text-center mb-10 md:h-[80vh]"
      >
        <h1 className="text-2xl md:text-4xl mb-10">
          Schedule Your Ark Spa Serenity Session Today !
        </h1>
        <p>
          Don’t Wait to Feel Great — Your Ark Spa Retreat Awaits! Step into a
          world where relaxation meets rejuvenation.
        </p>
        <p className="mb-10 hidden md:inline-block">
          Let every touch and aroma revive your senses. Rediscover balance,
          beauty, and peace—all in one serene escape.
        </p>
        <a
          href="https://wa.me/919584885121?text=Hi%2C%20I%20would%20like%20to%20book%20a%20spa%20session.%20Please%20share%20the%20details."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            type="button"
            className="p-3 bg-[#228e58] rounded text-gray-200 cursor-pointer mt-5 hover:bg-[#498148]"
          >
            Book on Whatsapp
          </button>
        </a>
      </div>
  )
}

export default Schedule