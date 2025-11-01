// src/components/TestimonialsSection.jsx
import { motion } from "framer-motion";

const testimonials = [
  { name: "Amit Verma", text: "SwiftCourier has transformed our logistics. Super reliable!" },
  { name: "Sara Khan", text: "Amazing support and on-time delivery every time." },
  { name: "Rahul Mehta", text: "Best courier experience so far — tracking is spot-on!" },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-gray-100 py-20 text-center">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-12"
      >
        What Our Clients Say
      </motion.h3>

      <div className="flex flex-col md:flex-row justify-center gap-8 px-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="max-w-sm mx-auto bg-white shadow-lg p-6 rounded-xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
          >
            <p className="italic text-gray-700">"{t.text}"</p>
            <h5 className="mt-4 font-semibold text-blue-600">- {t.name}</h5>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
