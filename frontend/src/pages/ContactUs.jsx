import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  FaQuestionCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "@mui/material/Slider";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const faqs = [
  {
    question: "How can I get in touch?",
    answer: "You can fill out the contact form or email us directly at contact@yourdomain.com.",
  },
  {
    question: "What are your working hours?",
    answer: "Our team is available Sunday to Friday, 10 AM to 6 PM.",
  },
  {
    question: "Where are you located?",
    answer: "We are located in Syaulibazar, Chitwan. Check the contact info down.",
  },
  {
    question: "Do you offer remote consultations?",
    answer: "Yes, we offer remote consultations via video call. Just ask in the form!",
  },
];
// Checkbox handler for reasons
  

const ContactUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [reasons, setReasons] = useState([]);
  const [budget, setBudget] = useState([15000, 500000]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const reasonOptions = ["Web Design", "Mobile App Design", "Software", "Others"];

  const toggleReason = (option) => {
    setReasons((prev) =>
      prev.includes(option) ? prev.filter((r) => r !== option) : [...prev, option]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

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
          budget: { min: budget[0], max: budget[1] },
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
    <>
      <Navbar />

      <section className="bg-[#0e0e0e] text-white py-16 px-4 sm:py-20 sm:px-6 lg:py-24 lg:px-8 w-full">
        <div className="max-w-3xl mx-auto space-y-16 sm:space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-aos="fade-up"
            className="bg-[#120e24] w-full p-8 sm:p-10 border border-purple-700 shadow-[0_0_20px_2px_rgba(168,85,247,0.15)] rounded-lg"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-purple-400">Send Us a Message</h2>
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
                    className="w-full bg-[#1e1e1e] text-white border border-purple-600 outline-none py-3 px-4 rounded-md focus:border-pink-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-white text-sm font-semibold">Email</label>
                  <input
                    type="email"
                    placeholder="Type here"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1e1e1e] text-white border border-purple-600 outline-none py-3 px-4 rounded-md focus:border-pink-500"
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
                  sx={{
                    color: "#a855f7",
                    "& .MuiSlider-thumb": {
                      "&:hover, &.Mui-focusVisible": {
                        boxShadow: "0 0 0 8px rgba(168, 85, 247, 0.16)",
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
                  className="w-full bg-[#1e1e1e] text-white border border-purple-600 outline-none py-3 px-4 rounded-md focus:border-pink-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={status === "Sending..."}
                  className={`px-6 py-3 rounded-md transition w-full text-lg sm:text-xl font-semibold ${
                    status === "Sending..." ? "bg-purple-400 cursor-not-allowed" : "bg-purple-700 hover:bg-pink-600"
                  } text-white`}
                >
                  {status === "Sending..." ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
 {/* Contact Information at the bottom */}
      <div className="mt-12 border-t border-purple-700 pt-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-6">Contact Information</h2>
        <div className="space-y-4 text-gray-300 text-base sm:text-lg">
          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-pink-500 mt-1" />
            <p>Syaulibazar, Chitwan, Nepal</p>
          </div>
          <div className="flex items-start gap-4">
            <FaPhoneAlt className="text-pink-500 mt-1" />
            <p>+977-9811240470 / 9845047014</p>
          </div>
          <div className="flex items-start gap-4">
            <FaEnvelope className="text-pink-500 mt-1" />
            <p>info@kreatechhub.com</p>
          </div>
          <p className="mt-6 text-sm sm:text-base text-gray-400">
            We usually reply within 24 hours. Feel free to reach out for any queries, partnership requests, or support!
          </p>
        </div>
        <div className="flex gap-4 mt-8 text-2xl sm:text-3xl">
          <a href="https://www.facebook.com/profile.php?id=61577693339827" className="text-purple-400 hover:text-pink-500 transition"><FaFacebookF /></a>
          <a href="https://www.linkedin.com/company/kreatech-hub/about/" className="text-purple-400 hover:text-pink-500 transition"><FaLinkedinIn /></a>
          <a href="https://www.instagram.com/kreatechhub/" className="text-purple-400 hover:text-pink-500 transition"><FaInstagram /></a>
        </div>
      </div>
    </motion.div>

  

          {/* FAQ Section */}
          <div className="w-full" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-12 text-purple-400 text-center">Frequently Asked Questions</h2>
            <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col sm:flex-row items-start sm:items-center space-x-0 sm:space-x-4 bg-[#1a1a1a] p-5 sm:p-6 rounded-lg border border-purple-700 shadow-sm hover:shadow-purple-500 transition"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 + 0.2 }}
                >
                  <FaQuestionCircle className="text-purple-400 text-3xl flex-shrink-0 mb-2 sm:mb-0 mt-0" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-1">{faq.question}</h3>
                    <p className="text-gray-300 text-sm sm:text-base">{faq.answer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section with your Location */}
      <section className="bg-[#0e0e0e] text-white py-12 px-4 sm:py-16 sm:px-6 lg:py-20 lg:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="overflow-hidden rounded-lg shadow-xl border border-purple-700"
            data-aos="fade-up"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <iframe
              title="KreaTechHub Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4169242819935!2d84.43292667533812!3d27.673506126983497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3994fb28641b411f%3A0xb99ae22d12910a2!2sKreaTechHub!5e0!3m2!1sen!2snp!4v1751453600023!5m2!1sen!2snp"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            ></iframe>

            
          </motion.div>
          {/* Toast Container */}
                      <ToastContainer position="top-right" autoClose={4000} />
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactUs;

