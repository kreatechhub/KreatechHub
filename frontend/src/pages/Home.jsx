import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroBg from "../assets/hero-bg.gif";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "@mui/material/Slider";

import appIcon from "../assets/appdevelopment.png";
import designIcon from "../assets/design.png";
import uiuxIcon from "../assets/uiuxdesign.png";
import webIcon from "../assets/webdevelopment.png";

import expertiseIcon from "../assets/expertise.png";
import clientcentricIcon from "../assets/clientcentric.png";
import resultdrivenIcon from "../assets/resultdriven.png";
import collaborativeIcon from "../assets/collaborative.png";

import squareIcon from "../assets/square.png";
import groupIcon from "../assets/group.png";
import Bloodlink from '../assets/BLL.png';
import Karmayogi from '../assets/Karmayogii.png';
import TMB from '../assets/mountain bridge logo.png';
import NCH from '../assets/nationalcity.png';
import NNA from '../assets/nepali-naati-academy-logo.png';
import STN from '../assets/supertea.png';
import DU from '../assets/DU.jpg';
import HS from '../assets/HS.jpg';
import KP from '../assets/KP.jpg';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaQuestionCircle } from "react-icons/fa";
import {
   FaQuoteLeft
} from "react-icons/fa";

const logos = [
  { src: Bloodlink, alt: "Bloodlink" },
  { src: Karmayogi, alt: "Karmayogi" },
  { src: TMB, alt: "The Mountain Bridge" },
  { src: NCH, alt: "National City Hospital" },
  { src: STN, alt: "Super Tea Nepal" },
  { src: NNA, alt: "Super Tea Nepal" },
];

const services = [
  { title: "Design", description: "Crafting clean, modern designs that reflect your brand with precision.", icon: designIcon },
  { title: "Web Development", description: "Building fast, responsive websites tailored to your business goals.", icon: webIcon },
  { title: "App Development", description: "Developing smooth, high-performance mobile apps for iOS and Android.", icon: appIcon },
  { title: "UI/UX Design", description: "Designing intuitive user experiences that blend function with simplicity.", icon: uiuxIcon },
];

const features = [
  {
    title: "Expertise",
    description: "Our team consists of highly skilled professionals who have a deep understanding of the digital landscape. We stay updated with the latest industry trends and best practices to deliver cutting-edge solutions.",
    icon: expertiseIcon,
  },
  {
    title: "Client-Centric Approach",
    description: "We prioritize our clients and their unique needs. We listen to your ideas, challenges, and goals to craft tailored solutions that drive real value.",
    icon: clientcentricIcon,
  },
  {
    title: "Results-Driven Solutions",
    description: "Our primary focus is on delivering results. We combine creativity and technical expertise to create digital products that drive business growth, enhance user experiences, and provide a competitive advantage.",
    icon: resultdrivenIcon,
  },
  {
    title: "Collaborative Partnership",
    description: "We value long-term relationships with our clients. We see ourselves as your digital partner, providing ongoing support, maintenance, and updates to ensure your digital products continue to thrive.",
    icon: collaborativeIcon,
  },
];
const testimonials = [
    {
      name: "Krishna Poudel",
      role: "Founder, Natti Academy",
      quote: "Kreatech brought our digital product to life seamlessly. Their technical skill and dedication stood out.",
      img: KP,
    },
    {
      name: "Dipesh Sedhai",
      role: "Operations Head, GlobalTrade Nepal",
      quote: "The team at Kreatech delivered a powerful CRM system that transformed our workflow. Professional and efficient.",
      img: DU,
    },
    {
      name: "Hari Sharma",
      role: "CTO, Techsthal Innovations",
      quote: "From web development to IT consulting, Kreatech exceeded our expectations at every step.",
      img: HS,
    },
  ];


const Home = () => {
    
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  

  // Form state:
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [reasons, setReasons] = useState([]); // for checkboxes
  const [budget, setBudget] = useState([15000, 500000]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  


  // Checkbox handler for reasons
  const reasonOptions = ["Web Design", "Mobile App Design", "Software", "Others"];
  const toggleReason = (option) => {
    setReasons(prev =>
      prev.includes(option) ? prev.filter(r => r !== option) : [...prev, option]
    );
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    // Prepare reason as string (comma separated)
    const reasonStr = reasons.join(", ");
    try {
      const res = await fetch("https://kreatechhub.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname,
          email,
          reason: reasonStr,
          message,
          budget: {
            min: budget[0],
            max: budget[1],
          },
        }),
      });
      const data = await res.json();

      if (res.ok) {
              toast.success("Message sent successfully!");
              setFullname("");
              setEmail("");
              setReasons([]);
              setBudget([15000, 500000]);
              setMessage("");
            } else {
              toast.error(data.error || "Failed to send message.");
            }
          } catch (error) {
            toast.error("Network error. Please try again later.");
          }
      
          setTimeout(() => setStatus(""), 5000);
        };
  return (
    <div className="bg-white text-white dark:text-white dark:bg-black ">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-4 pt-28 z-10 ">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.3)), url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mb-6 z-10" data-aos="fade-up">
          Empowering Innovation <br /> with Tech-Driven Solutions
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 z-10" data-aos="fade-up">
          <span className="text-sm text-gray-300">For</span>
          {["Innovative Startups", "Enterprise Visionaries", "Purpose-Driven Organizations", "Changemakers"].map((text, idx) => (
            <button key={idx} className="px-4 py-1.5 bg-black/50 hover:bg-black/80 hover:scale-105 transition-all text-white rounded-full text-sm">
              {text}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12 z-10" data-aos="fade-up">
          <Link to="/work" className="px-6 py-2 border border-white rounded-md hover:bg-white hover:text-black hover:scale-105 transition-all">
            Our Works
          </Link>
          <Link to="/contactus" className="px-6 py-2 bg-purple-500 hover:bg-purple-600 rounded-md hover:scale-105 transition-all text-white">
            Contact Us
          </Link>
        </div>

        

      <div className="w-full mt-10 bg-white/10 backdrop-blur-md border-t border-b border-white/10 py-6 z-10">
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 px-4 md:px-12">
    {logos.map((logo, i) => (
      <div
        key={i}
        className="w-28 h-16 flex items-center justify-center mx-auto"
      >
        <img
          src={logo.src}
          alt={logo.alt}
          className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition duration-300"
        />
      </div>
    ))}
  </div>
</div>


      </section>

      {/* Services Section */}
      <div className="relative overflow-hidden bg-[#120E23]">
      
      <section className="text-center px-4 mt-20 mb-28 bg-[#120E23] overflow-x-hidden">
        <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">Our Services</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-16" data-aos="fade-up">
          Transform your brand with our innovative digital solutions...
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {services.map((service, idx) => (
            <div key={idx} className="p-6 border border-purple-700 rounded-2xl bg-black/40 flex flex-col justify-between h-full transition-all duration-300 hover:bg-purple-900/10 hover:shadow-[0_0_30px_3px_rgba(168,85,247,0.6)]" data-aos="zoom-in">
              <div className="flex items-center justify-center w-16 h-16 bg-black rounded-lg mb-6 shadow-lg border border-purple-800 mx-auto transition-transform hover:scale-110">
                <img src={service.icon} alt={service.title} className="h-8 w-8 object-contain" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6 text-sm">{service.description}</p>
              <Link to="/services" className="mt-auto px-5 py-2 bg-black border border-white/10 rounded-md hover:bg-white hover:text-black transition-all duration-300 shadow-md inline-block text-center">
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </section>
      </div>

      {/* Why Choose Us Section */}
      <div className="relative overflow-hidden bg-[#120E23]">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-500/40 rounded-full blur-[250px] z-0 pointer-events-none"></div>

        <section className="relative px-4 py-20 z-10">
          <div className="relative max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">Why Choose KreaTechHub ?</h2>
            <p className="text-gray-300" data-aos="fade-up">
      A team of skilled professionals committed to quality, innovation, and measurable impact.            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto text-left">
            {features.map((item, index) => (
              <div key={index} className={`flex gap-4 items-start p-6 border-t border-l border-white/10 ${index % 2 === 1 ? 'border-r' : ''} ${index >= 2 ? 'border-b' : ''}`} data-aos="fade-up">
                <div className="min-w-[60px] min-h-[60px] bg-black border border-purple-700 rounded-xl flex items-center justify-center shadow-lg transition-transform hover:scale-110">
                  <img src={item.icon} alt={item.title} className="h-6 w-6 object-contain" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

       {/* Testimonials */}
<div className="mt-16 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8 mb-20">
  <h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-12">What Our Clients Say</h2>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
    {testimonials.map((t, i) => (
      <div
        key={i}
        className="bg-[#1a1a2e] p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition"
        data-aos="fade-up"
        data-aos-delay={i * 100}
      >
        <img
          src={t.img}
          alt={t.name}
          className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
        />
        <FaQuoteLeft className="text-purple-400 text-2xl mb-3" />
        <p className="text-gray-300 mb-4">"{t.quote}"</p>
        <h4 className="font-semibold text-white">{t.name}</h4>
        <span className="text-sm text-gray-500">{t.role}</span>
      </div>
    ))}
  </div>
</div>

       

        {/* FAQ */}
        <section className="relative px-4 pb-24 z-10 bg-[#120E23] overflow-hidden ">
          <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-purple-500/30 rounded-full blur-[200px] z-0 pointer-events-none"></div>

          <div className="max-w-4xl mx-auto text-center mb-12 relative z-10">
            <h2 className="text-4xl font-bold mb-4 mt-15" data-aos="fade-up">Frequently Asked Questions</h2>
            <p className="text-gray-300" data-aos="fade-up">
              Have questions? Here are some common queries about our services and process at KreaTechHub.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 relative z-10">
            {[ 
              {
                question: "What services does KreaTechHub provide?",
                answer: "We specialize in website and web system development, mobile applications, custom software solutions, digital marketing, and UI/UX design—offering end-to-end IT services for your business growth.",
              },
              {
                question: "How long does a typical project take?",
                answer: "Project duration varies depending on complexity, but most websites and apps are delivered within 2–8 weeks.",
              },
              {
                question: "Can you update or redesign our current website or system?",
                answer: "Yes. We specialize in redesigning and optimizing legacy systems to meet modern standards with improved performance.",
              },
              {
                question: "What industries do you cater to?",
                answer: "We serve a wide range of industries including tech startups, healthcare, hospitality, logistics, e-commerce, education, and nonprofits.",
              },
              {
                question: "Do you offer post-launch maintenance and support?",
                answer: "Absolutely. We provide tailored support plans for updates, performance monitoring, and long-term scalability.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-black/30 p-6 rounded-xl border border-purple-700 hover:shadow-[0_0_20px_3px_rgba(168,85,247,0.3)] transition-all flex items-start gap-4" data-aos="fade-up">
                <div className="mt-1 text-purple-400">
                  <FaQuestionCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-300">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Final CTA Section */}
      <section className="relative px-4 py-28 text-center bg-[#120E23] overflow-hidden z-10">
        <div className="relative max-w-xl mx-auto">
          <img src={squareIcon} alt="Cube Icon" className="w-14 h-14 mx-auto mb-6" data-aos="fade-down" />
          <h2 className="text-3xl md:text-4xl font-semibold mb-4" data-aos="fade-up">
            Thank you for your Interest in <span className="text-purple-500">KreaTech Hub</span>.
          </h2>
          <p className="text-gray-300 mb-8" data-aos="fade-up" data-aos-delay="100">
            We would love to hear from you and discuss how we can help bring your digital ideas to life.
            Here are the different ways you can get in touch with us.
          </p>
          <Link to="/contactus">
            <button className="px-6 py-2 bg-purple-500 hover:bg-purple-600 rounded-md transition-all duration-300 text-white" data-aos="zoom-in">
              Start Project
            </button>
          </Link>
        </div>
        <img src={groupIcon} alt="Decorative Grid" className="absolute top-10 right-10 w-16 h-16 opacity-50" />
      </section>

      {/* Contact Form Section */}
      <section className="bg-black py-20 px-4">
  <div className="max-w-4xl mx-auto bg-[#141414] p-8 rounded-2xl shadow-lg border border-white/10 space-y-8">
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Full Name & Email */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-white text-sm font-semibold">Full Name</label>
          <input
            type="text"
            placeholder="Type here"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            className="w-full bg-[#1e1e1e] text-white border border-gray-600 outline-none py-3 px-4 rounded-md focus:border-purple-500"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-white text-sm font-semibold">Email</label>
          <input
            type="email"
            placeholder="Type here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#1e1e1e] text-white border border-gray-600 outline-none py-3 px-4 rounded-md focus:border-purple-500"
          />
        </div>
      </div>

      {/* Contact Reason */}
      <div className="space-y-3">
        <label className="block text-white text-sm font-semibold">Why are you contacting us?</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {["Web Design", "Mobile App Design", "Software", "Others"].map((option, idx) => (
            <label key={idx} className="flex items-center gap-2 text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                className="form-checkbox accent-purple-500 h-4 w-4"
                checked={reasons.includes(option)}
                onChange={() => toggleReason(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-3">
        <label className="block text-white text-sm font-semibold">Your Budget</label>
        <p className="text-gray-400 text-sm">Slide to indicate your budget range</p>
        <Slider
          value={budget}
          onChange={(e, newValue) => setBudget(newValue)}
          min={15000}
          max={500000}
          step={1000}
          color="secondary"
          valueLabelDisplay="off"
          sx={{
            color: "#a855f7",
            '& .MuiSlider-thumb': {
              '&:hover, &.Mui-focusVisible': {
                boxShadow: '0 0 0 8px rgba(168, 85, 247, 0.16)',
              },
            },
          }}
        />
        <div className="flex justify-between text-gray-300 text-sm">
          <span>Rs{budget[0]}</span>
          <span>Rs{budget[1]}</span>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label className="block text-white text-sm font-semibold">Your Message</label>
        <textarea
          placeholder="Type here"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-[#1e1e1e] text-white border border-gray-600 outline-none py-3 px-4 rounded-md focus:border-purple-500 resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="text-center pt-6">
        <button
          type="submit"
          disabled={status === "Sending..."}
          className={`px-6 py-3 rounded-md transition ${
            status === "Sending..." ? "bg-purple-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
          } text-white`}
        >
          {status === "Sending..." ? "Sending..." : "Submit"}
        </button>
      </div>

       
      
    </form>
    {/* Toast Container */}
            <ToastContainer position="top-right" autoClose={4000} />
  </div>
</section>

      <Footer />
    </div>
  );
};

export default Home;
