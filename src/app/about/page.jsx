import React from "react";
import Image from "next/image";
import Schedule from "../../Components/Schedule"
import AboutStyle from "../../Styles/About.module.css";

const AboutPage = () => {
  return (
    <section
      id="about_section"
      className="min-h-screen w-[95%] m-auto mt-5 text-gray-200 overflow-hidden px-10"
    >
      <div
        className="flex flex-col justify-center items-center m-auto md:h-[60vh] text-center rounded-lg shadow-xl "
        id={AboutStyle.Hero_section}
      >
        <h1 className="md:text-7xl text-4xl mb-5 font-bold">About Us</h1>
        <p>
          Welcome to our application! We are dedicated to providing the best
          user experience.
        </p>
        <p>Our team is committed to continuous improvement and innovation.</p>
      </div>
      <div className="md:flex-row flex flex-col justify-between items-center mt-10 mb-10 flex-wrap gap-5 py-2    ">
        <Image
          src="https://images.pexels.com/photos/4599434/pexels-photo-4599434.jpeg"
          alt="spa_img"
          height={100}
          width={100}
          className={AboutStyle.About_image}
        />
        <div className="md:w-[70%] m-auto text-center md:text-left">
          <h2 className="md:text-5xl text-2xl font-bold mb-4  rounded-lg   ">
            Welcome to Ark Spa – serene destination for ultimate relaxation.
          </h2>
          <p>
            At Ark Spa, nestled in the heart of Indore, we believe true wellness
            begins with deep relaxation. Our expert therapists, calming
            ambiance, and curated treatments are designed to help you unwind and
            rejuvenate. Whether you're here for a quick escape or a full spa
            day, Ark Spa promises a transformative experience.
          </p>
          <p>
            From soothing massages to revitalizing facials, each treatment is
            tailored to your needs. Our tranquil environment, infused with
            calming scents and soft music, ensures you leave feeling refreshed
            and renewed. Join us at Ark Spa, where every visit is a step towards
            serenity and well-being.
          </p>
        </div>

        {/* <Image  
            src="https://images.pexels.com/photos/6628807/pexels-photo-6628807.jpeg"
            alt="spa_img"
            height={100}
            width={100}
            className={AboutStyle.About_image}
            // style={{ height:"250px" }}
          /> */}
      </div>
      <h2 className="md:text-5xl text-2xl font-bold py-4 md:h-40 border-b-1 md:mb-5 md:leading-15">
        Transforming Stress into Serenity! Our Goal is Your Full Wellness
      </h2>
      <div className="md:py-6 h-40 border-b-1 ">
        <h2 className="md:text-4xl text-xl md:mb-5">Our Vision</h2>
        <p>
          To be Indore’s most trusted and rejuvenating spa destination—where
          every individual finds peace, balance, and renewed energy through
          holistic wellness experiences.
        </p>
      </div>
      <div className="md:py-6 h-40 ">
        <h2 className="md:text-4xl text-xl md:mb-5">Our Mission</h2>
        <p>
          At Ark Spa, our mission is to provide a serene sanctuary where body,
          mind, and spirit are nurtured with care. Through skilled therapy,
          calming ambiance, and personalized attention, we aim to transform
          everyday stress into lasting serenity—one session at a time.
        </p>
      </div>
      <div className="md:h-[100vh]">
        <div className="md:flex justify-between mt-10 gap-15 py-2 ">
          <h2 className="md:text-4xl text-2xl font-bold ">
            The Distinctive Advantages of Our Spa Sanctuary
          </h2>
          <p className="md:w-[70%]">
            At Ark Spa, what sets us apart is the perfect blend of luxury,
            authenticity, and personalized care. Our sanctuary offers a
            thoughtfully curated space where every detail—from the soothing
            aroma to the tranquil ambiance—is designed to elevate your wellness
            journey.
          </p>
        </div>
        {/* ..................................................... */}
        <div className="md:flex-row flex flex-col items-center justify-between gap-15 py-2 md:h-[90%]">
          <Image
            src="https://images.pexels.com/photos/5240696/pexels-photo-5240696.jpeg"
            alt="spa_img"
            height={100}
            width={200}
            className={AboutStyle.Advantage_image }
            // style={{ height:"250px" }}
          />
          <div className="flex-col flex items-center justify-center md:w-[60%] md:h-[100%] ">
            <div className="flex md:items-start justify-center gap-5 md:gap-10 border-b-1 md:h-[40%] ">
              <div className="w-[50%]">
                <h3 className="md:text-2xl text-xl font-bold">
                  Expertly Curated Wellness Rituals
                </h3>
                <p>
                  At Ark Spa, our wellness rituals are thoughtfully designed to
                  nurture your body, mind, and soul.
                </p>
              </div>
              <div className="w-[50%]">
                <h3 className="md:text-2xl text-xl font-bold">
                  Personalized Attention to Your Well-Being
                </h3>
                <p className="">
                  At Ark Spa, your wellness journey is uniquely yours — every
                  treatment is customized to meet your individual needs. Our
                  attentive therapists ensure you receive care that nurtures
                  both body and mind.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-5 md:gap-10 h-[40%] ">
              <div className="w-[50%]">
                <h3 className="md:text-2xl text-xl font-bold">
                  Tranquil Oasis in the Heart of the City
                </h3>
                <p>
                  Discover peace and serenity at Ark Spa, perfectly tucked away
                  in Indore’s vibrant center. Escape the city buzz and step into
                  a calming haven designed to soothe your senses.{" "}
                </p>
              </div>
              <div className="w-[50%]">
                <h3 className="md:text-2xl text-xl font-bold">
                  Natural Ingredients for Radiant Results
                </h3>
                <p className="">
                  We use pure, plant-based ingredients to nourish your skin and
                  body from within. Our treatments are crafted with nature’s
                  finest to reveal your natural glow and vitality.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Schedule/>
    </section>
  );
};

export default AboutPage;
