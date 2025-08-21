import React from "react";
import Hero4Styles from "../Styles/Home.module.css";
// This component displays a video section with controls and subtitles
const Video_Section = () => {
  return (
   <>
    <video
      width="auto"
      height="auto"
      autoPlay
      loop
      muted
      preload="metadata"
      className={`${Hero4Styles.Video_Section}`}
    >
      <source
        src="https://videos.pexels.com/video-files/3780084/3780084-hd_1920_1080_25fps.mp4"
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
    <div className="mt-10 md:flex justify-between w-[100%] p-5">
        <h2 className="text-5xl">Your path to relaxation starts here</h2>
        <div className="flex flex-col justify-center items-start  w-[70%]">
                    <p>Escape the chaos of daily life and treat yourself to the relaxation you deserve. With our instant booking option, your personalized pampering session is just a tap away. Reserve now and step into a world of calm, care, and rejuvenation.</p>
        <a
          href="https://wa.me/919584885121?text=Hi%2C%20I%20would%20like%20to%20book%20a%20spa%20session.%20Please%20share%20the%20details."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type='button' className='p-3 bg-[#228e58] rounded text-lg cursor-pointer mt-8  hover:bg-[#498148] hover:scale-115 transition-all duration-300'>
            Book on Whatsapp
          </button>
        </a>
        </div>
    </div>
   </>
  );
};

export default Video_Section;
