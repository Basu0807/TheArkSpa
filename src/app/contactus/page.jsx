'use client';
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { CiMapPin } from "react-icons/ci";
import { IoMdCall } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { IoMdTime } from "react-icons/io";
const ContactPage = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'your_service_id',
        'your_template_id',
        form.current,
        'your_public_key'
      )
      .then(
        () => {
          toast.success('Message sent successfully!');
          e.target.reset();
        },
        (error) => {
          toast.error('Failed to send message. Please try again.');
        }
      );
  };

  return (
    <section className="Service_Page min-h-screen w-[95%] mx-auto mt-10 text-gray-200">
      <div className="flex flex-col justify-center items-center text-center mb-10">
        <h1 className="text-2xl md:text-5xl font-bold mb-6">Contact Us</h1>
        <p className="w-full md:w-[60%] text-gray-300 leading-relaxed">
          We’d love to hear from you! Whether you're ready to book your next relaxation session or simply have a question, the team at <span className="font-semibold text-[#c29d3d]">Ark Spa</span> is here to help.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Details */}
        <div className=" p-6 rounded-xl shadow-lg space-y-5">
          <h2 className="text-2xl font-bold mb-4 "><CiMapPin className='inline-block'/> Visit Us</h2>
          <p className="text-lg">The Ark Spa, Malhar Mega Mall, Shop No 30 2nd Floor PU4, AB Rd, Scheme No 54, Indore, Madhya Pradesh 452010</p>

          <h2 className="text-2xl font-bold mt-6 "><IoMdCall className='inline-block'/> Call Us</h2>
          <p className="text-lg">+91-95848 85121</p>

          <h2 className="text-2xl font-bold mt-6 "><MdOutlineEmail className='inline-block'/> Email</h2>
          <p className="text-lg">thearkgroup2022@gmail.com</p>

          <h2 className="text-2xl font-bold mt-6 "> <IoMdCall className='inline-block'/>Hours</h2>
          <p className="text-lg">Open All Days – 11:00 AM to 9:00 PM</p>
        </div>

        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className=" p-6 rounded-xl shadow-lg space-y-5"
        >
          <h2 className="text-3xl font-bold mb-4 ">📬 Send a Message</h2>

          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-700"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-600 cursor-pointer transition-colors duration-300 py-3 rounded-md text-white font-semibold text-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
