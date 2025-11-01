// src/components/HeroSection.jsx
import { motion } from "framer-motion";
import { images } from "../constants/images";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex-1"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Delivering <span className="text-blue-600">Speed</span> &{" "}
          <span className="text-blue-600">Safety</span> Nationwide.
        </h2>
        <p className="text-gray-600 mt-4 text-lg">
          Experience lightning-fast courier delivery with real-time tracking and guaranteed safety.
        </p>

        <div className="mt-6 flex gap-4">
          <button
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Get Started
          </button>
          <button
            className="px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition duration-300"
          >
            Learn More
          </button>
        </div>
      </motion.div>

      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        src={images.aximodel}
        alt="Courier Illustration"
        className="w-full md:w-1/2 mt-10 md:mt-0 rounded-lg"
      />
    </section>
  );
}