import React from "react";
import { motion } from "framer-motion";
import Img1 from "../assets/one.jpg"
import Img2 from "../assets/two.png"
import Img3 from "../assets/three.jpg"
import Img4 from "../assets/four.jpg"
const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-200 blur-3xl opacity-20 rounded-full -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200 blur-3xl opacity-20 rounded-full -z-10 animate-pulse"></div>

      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-center lg:text-left"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-indigo-700 mb-6">
            About Us
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            At <span className="font-semibold text-indigo-600">CreditFix</span>,
            we believe everyone deserves a fresh financial start. Our team helps
            individuals improve their credit scores by identifying and removing
            inaccurate or outdated credit report entries.  
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            We also provide personalized financial guidance to empower you with
            the knowledge and tools for long-term stability and confidence.
          </p>
          <a
            href="#services"
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-md hover:bg-indigo-700 transition duration-300"
          >
            Explore Our Services
          </a>
        </motion.div>

        {/* Right Side – Image Collage */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="lg:w-1/2 grid grid-cols-2 gap-4"
        >
          <img
            src={Img1}
            alt="Credit Improvement"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 "
          />
          <img
            src={Img2}
            alt="Financial Growth"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
          <img
            src={Img3}
            alt="Team Support"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
          <img
            src={Img4}
            alt="Credit Analysis"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
