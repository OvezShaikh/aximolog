// src/components/CTASection.jsx
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-20 bg-blue-600 text-center text-white"
    >
      <h3 className="text-4xl font-bold mb-4">Ready to Ship Smarter?</h3>
      <p className="text-blue-100 mb-6">
        Join thousands of businesses that trust SwiftCourier.
      </p>
      <button
        className="px-6 py-3 text-lg font-semibold rounded-lg bg-white text-blue-600 hover:bg-blue-50 transition duration-300"
      >
        Get Started Now
      </button>
    </motion.section>
  );
}
