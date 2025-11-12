import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  BarChart3,
  FileCheck,
  Wallet,
  TrendingUp,
  HelpCircle,
} from "lucide-react";

const educationSteps = [
  {
    id: 1,
    title: "Step 1: Understand Credit Scores",
    description:
      "Learn how credit scores are calculated, what affects them, and why maintaining a good score is vital for financial health.",
    icon: <BarChart3 className="text-indigo-600" size={36} />,
  },
  {
    id: 2,
    title: "Step 2: Read & Analyze Reports",
    description:
      "Explore how to read your credit report, identify errors, and understand each section like payment history and credit utilization.",
    icon: <FileCheck className="text-indigo-600" size={36} />,
  },
  {
    id: 3,
    title: "Step 3: Dispute Incorrect Entries",
    description:
      "Get a detailed walkthrough on how to dispute inaccurate or unfair information directly with credit bureaus.",
    icon: <HelpCircle className="text-indigo-600" size={36} />,
  },
  {
    id: 4,
    title: "Step 4: Rebuild & Improve",
    description:
      "Rebuild your score strategically with secured cards, consistent payments, and debt management techniques.",
    icon: <Wallet className="text-indigo-600" size={36} />,
  },
  {
    id: 5,
    title: "Step 5: Grow Financial Confidence",
    description:
      "Adopt smart money habits, improve budgeting, and build a foundation for long-term credit health and stability.",
    icon: <TrendingUp className="text-indigo-600" size={36} />,
  },
  {
    id: 6,
    title: "Step 6: Keep Learning & Monitoring",
    description:
      "Continue monitoring your credit, stay updated with score changes, and avoid future credit pitfalls.",
    icon: <BookOpen className="text-indigo-600" size={36} />,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gradient-to-r from-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-indigo-600">Credit Education Journey</h2>
          <p className="text-gray-600 mt-3 text-lg max-w-2xl mx-auto">
            Follow our step-by-step interactive path to master your understanding of credit, reports, and financial confidence.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line in center */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-200 hidden md:block"></div>

          {educationSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`mb-12 flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div
                className={`md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                } text-center md:text-left`}
              >
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {step.description}
                </p>
                <button className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">
                  Explore Step
                </button>
              </div>

              {/* Icon Node */}
              <div className="relative z-10 flex justify-center items-center bg-white rounded-full shadow-lg p-4 border-2 border-indigo-600 md:w-16 md:h-16 w-14 h-14">
                {step.icon}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">
            Ready to Begin Your Learning Journey?
          </h3>
          <p className="text-gray-500 mb-6">
            Join our free interactive lessons and master the art of credit repair today.
          </p>
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition text-lg shadow-md">
            Start Learning
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
