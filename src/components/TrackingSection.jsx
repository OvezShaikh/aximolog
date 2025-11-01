// src/components/TrackingSection.jsx
import { motion } from "framer-motion";

export default function TrackingSection() {
  return (
    <motion.section
      id="track"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-blue-600 py-16 text-white text-center"
    >
      <h3 className="text-3xl font-semibold mb-4">Track Your Shipment</h3>
      <p className="text-blue-100 mb-6">Enter your tracking number to get live updates.</p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto px-4">
        <input
          type="text"
          placeholder="Enter Tracking ID"
          className="flex-1 w-full px-3 py-3 rounded-lg text-gray-800 placeholder-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition duration-300">
          Track
        </button>
      </div>
    </motion.section>
  );
}
