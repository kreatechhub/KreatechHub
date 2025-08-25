import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaGlobe } from "react-icons/fa";
import logo from "../assets/KTH_LOGOO.png";

const Footer = () => {
  return (
    <footer className="bg-[#3c2f78] text-white px-6 pt-8 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & description */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
<img
  src={logo}
  alt="Logo"
  className="w-12 h-12 rounded-xl object-cover transition-transform duration-300 ease-in-out scale-500 ml-10"
/>

          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Youth-driven IT solutions built for the modern world.
          </p>

          {/* Email Subscription */}
          <form className="flex flex-col sm:flex-row items-center gap-2 mt-28 ">
            <input
              type="email"
              placeholder="Your email"
              className="w-full sm:w-auto flex-1 bg-[#5a4ca0] text-white placeholder:text-gray-300 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              className="bg-purple-400 hover:bg-purple-500 px-8 py-3 text-white font-semibold rounded-full transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
  <li><a href="/" className="hover:text-purple-400 transition">Home</a></li>
  <li><a href="services" className="hover:text-purple-400 transition">Services</a></li>
  <li><a href="work" className="hover:text-purple-400 transition">Work</a></li>
  <li><a href="process" className="hover:text-purple-400 transition">Process</a></li>
  <li><a href="about" className="hover:text-purple-400 transition">About</a></li>
  <li><a href="contactus" className="hover:text-purple-400 transition">Contact Us</a></li>
</ul>

        </div>

        {/* Help */}
        <div>
  <h3 className="font-bold mb-4">Help</h3>
  <ul className="space-y-2 text-gray-300 text-sm">
    <li>
      <a href="work" className="hover:text-purple-400 transition-colors duration-200">What kind of work do you specialize in?</a>
    </li>
    <li>
      <a href="services" className="hover:text-purple-400 transition-colors duration-200">What services do you offer?</a>
    </li>
    <li>
      <a href="process" className="hover:text-purple-400 transition-colors duration-200">How does your process work?</a>
    </li>
    <li>
      <a href="contactus" className="hover:text-purple-400 transition-colors duration-200">How can I get in touch?</a>
    </li>
    <li>
      <a href="about" className="hover:text-purple-400 transition-colors duration-200">Who are you and what’s your story?</a>
    </li>
  </ul>
</div>


        {/* Contacts */}
        <div>
          <h3 className="font-bold mb-4">Contacts</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
 <li className="flex items-center hover:text-purple-400 gap-3">
      <FaPhoneAlt className="text-purple-400" />
      9845047014 / 9811240470
    </li>
    <li className="flex items-center gap-3 hover:text-purple-400 transition">
      <FaMapMarkerAlt className="text-purple-400" />
      Chitwan, Syaulibazar
    </li>
     <li className="flex items-center gap-3 transition">
      <FaEnvelope className="text-purple-400" />
      <a
        href="mailto:kreatechhub@gmail.com"
        className="hover:text-purple-400 transition"
      >
        kreatechhub@gmail.com
      </a>
    </li>
   <li className="flex items-center gap-3 transition">
      <FaGlobe className="text-purple-400" />
      <a
        href="https://www.kreatechhub.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition"
      >
        www.kreatechhub.com
      </a>
    </li>
          </ul>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="border-t border-gray-400 mt-16 pt-6 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto">
        <p className="text-sm text-gray-300">
          @ KreaTechHub. All rights reserved.
        </p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <a
            href="https://www.facebook.com/profile.php?id=61577693339827"
            className="text-white bg-[#5a4ca0] p-2 rounded transition duration-300 hover:text-[#1877F2]" // Facebook blue
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="https://www.instagram.com/kreatechhub/"
            className="text-white bg-[#5a4ca0] p-2 rounded transition duration-300 hover:text-[#E1306C]" // Instagram pink
          >
            <FaInstagram size={18} />
          </a>
        
          <a
            href="https://www.linkedin.com/company/kreatech-hub/about/"
            className="text-white bg-[#5a4ca0] p-2 rounded transition duration-300 hover:text-[#0A66C2]" // LinkedIn blue
          >
            <FaLinkedinIn size={18} />
          </a>
        </div>  
      </div>
    </footer>
  );
};

export default Footer;
