import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-scroll";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-500 to-purple-500"
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Content */}
      <motion.div
        className="z-10 px-4 max-w-2xl text-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Repair Your Credit. <br />
          <span className="text-yellow-300">Rebuild Your Future.</span>
        </motion.h2>

        <motion.p
          className="text-lg text-gray-100 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Get personalized strategies to fix credit report errors, boost your score,
          and take control of your financial health.
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div
          className="flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Link
            to="contact"
            smooth={true}
            duration={700}
            offset={-70}
            className="bg-yellow-300 text-indigo-800 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-all cursor-pointer"
          >
            Free Consultation
          </Link>
          <Link
            to="education"
            smooth={true}
            duration={700}
            offset={-70}
            className="border border-yellow-300 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 hover:text-indigo-800 transition-all cursor-pointer"
          >
            Learn More
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating Stats */}
      <motion.div
        className="z-10 absolute bottom-28 grid grid-cols-3 gap-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="text-center">
          <h3 className="text-3xl font-bold">1,000+</h3>
          <p className="text-sm text-gray-300">Credit Reports Fixed</p>
        </div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">850</h3>
          <p className="text-sm text-gray-300">Max Credit Score Clients</p>
        </div>
        <div className="text-center">
          <h3 className="text-3xl font-bold">5★</h3>
          <p className="text-sm text-gray-300">Client Satisfaction</p>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 text-white flex flex-col items-center cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <Link to="about" smooth={true} duration={600} offset={-70}>
          <ChevronDown size={32} className="text-yellow-300" />
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
