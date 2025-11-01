// src/components/ServicesSection.jsx
import { motion } from "framer-motion";

const services = [
  { title: "Same-Day Delivery", desc: "Fastest local deliveries with real-time tracking." },
  { title: "International Shipping", desc: "Ship anywhere in the world securely." },
  { title: "Warehouse Storage", desc: "Safe storage for your business inventory." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="px-8 py-20 text-center">
      <h3 className="text-3xl font-bold text-gray-900 mb-12">Our Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl"
          >
            <h4 className="text-xl font-semibold text-blue-600">{service.title}</h4>
            <p className="text-gray-600 mt-3">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
