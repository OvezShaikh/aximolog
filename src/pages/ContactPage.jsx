// src/pages/ContactPage.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b mt-12 from-white to-gray-100 flex flex-col overflow-hidden w-full">
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow w-full py-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
          Contact Us
        </h1>

        {/* Subtext */}
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
          Have a question or need assistance? We’re here to help.
          Fill out the form below and our team will get back to you promptly.
        </p>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6 sm:p-8 md:p-10 relative z-0">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Left column inputs */}
            <div className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Right column textarea */}
            <div>
              <textarea
                placeholder="Your Message"
                rows="7"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition"
              ></textarea>
            </div>
          </form>

          {/* Submit Button */}
          <div className="flex justify-center mt-10">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition duration-200 font-semibold w-full sm:w-auto"
            >
              Send Message
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
