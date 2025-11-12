import React from "react";
import { motion } from "framer-motion";
import {
  FileSearch,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  Wallet,
  Clock,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Credit Report Analysis",
    description:
      "We analyze your credit reports to identify inaccuracies, outdated entries, and opportunities for improvement.",
    icon: <FileSearch size={40} className="text-indigo-600" />,
  },
  {
    id: 2,
    title: "Dispute Inaccuracies",
    description:
      "Our experts dispute incorrect or unfair entries with the credit bureaus to help clean up your record.",
    icon: <ShieldCheck size={40} className="text-indigo-600" />,
  },
  {
    id: 3,
    title: "Credit Score Improvement",
    description:
      "We help you understand the factors affecting your score and guide you on proven ways to boost it.",
    icon: <TrendingUp size={40} className="text-indigo-600" />,
  },
  {
    id: 4,
    title: "Financial Consultation",
    description:
      "Get personalized advice on managing credit cards, debts, and budgeting for a stronger financial future.",
    icon: <Wallet size={40} className="text-indigo-600" />,
  },
  {
    id: 5,
    title: "24/7 Support & Guidance",
    description:
      "Our team is here round-the-clock to assist you through every step of your credit repair journey.",
    icon: <MessageSquare size={40} className="text-indigo-600" />,
  },
  {
    id: 6,
    title: "Fast & Transparent Process",
    description:
      "We believe in results-driven service with regular updates, transparency, and trust.",
    icon: <Clock size={40} className="text-indigo-600" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-indigo-600">Our Services</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-lg">
            Empowering you with expert credit solutions to build, repair, and sustain your financial confidence.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 text-center border border-gray-100"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-500 mb-4">{service.description}</p>
              <button className="mt-2 px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
