import React from "react";

const LeadForm = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 py-16 px-6 md:px-12" id="leadform" >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left Section */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Credit Consulting <span className="text-blue-600">Advantage</span>
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Experience the power of expert credit guidance — designed to boost
            your financial confidence, repair your credit health, and guide you
            toward long-term success.
          </p>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-blue-600 text-lg">✔</span> Tailored credit
              improvement plans
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 text-lg">✔</span> Real-time progress
              and transparency
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 text-lg">✔</span> Professional
              support and insights
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 text-lg">✔</span> Data-backed
              strategies for better results
            </li>
          </ul>
        </div>

        {/* Right Section - Styled Form Card */}
        <div className="md:w-1/2 w-full bg-white rounded-2xl shadow-xl border border-blue-100 p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Connect with Us
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                First Name *
              </label>
              <input
                type="text"
                placeholder="John"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email *
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Company Name
            </label>
            <input
              type="text"
              placeholder="Your Company"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Available Time Slot *
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none">
              <option>Choose a time</option>
              <option>Morning (9 AM - 12 PM)</option>
              <option>Afternoon (12 PM - 4 PM)</option>
              <option>Evening (4 PM - 8 PM)</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Would you like a video demo?
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center">
                <input type="radio" name="demo" className="mr-2 text-blue-500" /> Yes
              </label>
              <label className="flex items-center">
                <input type="radio" name="demo" className="mr-2 text-blue-500" /> No
              </label>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="How can we help you?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <button
            onClick={() =>
              window.open(
                "https://docs.google.com/forms/d/e/1FAIpQLScajAHHfxRcpmN3w_VRBDI4VMCxTZ627f-ZVZQ-NSV0qn9eJg/viewform",
                "_blank"
              )
            }
            className="w-full mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-200 shadow-lg"
          >
            Submit
          </button>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;

