import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-800 overflow-hidden mt-12">
      <Navbar />

      {/* Hero / Intro Section */}
      <section className="w-full max-w-[1280px] mx-auto px-8 py-20 text-center lg:text-left">
        {/* Animated Heading */}
        <motion.h1
          className="text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Reliable <span className="text-blue-600">Delivery & Logistics</span> Services
        </motion.h1>

        {/* Animated Paragraph */}
        <motion.p
          className="max-w-3xl text-gray-600 mb-12 text-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          We specialize in fast, secure, and cost-efficient package delivery across
          multiple locations. From pickup to final delivery, our logistics network
          ensures every parcel reaches safely and on time.
        </motion.p>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-10">
          {[
            {
              title: "Express Delivery",
              desc: "Get your packages delivered at lightning speed with our same-day and next-day delivery options.",
            },
            {
              title: "Real-Time Tracking",
              desc: "Track your parcels in real time through GPS and barcode tracking for full visibility.",
            },
            {
              title: "Last-Mile Delivery",
              desc: "Efficient doorstep delivery ensuring your packages reach safely and on schedule.",
            },
            {
              title: "Package Handling & Sorting",
              desc: "Automated sorting and labeling systems for precise package management.",
            },
            {
              title: "Fleet & Route Optimization",
              desc: "AI-powered route planning for efficient deliveries and minimal delays.",
            },
            {
              title: "Warehouse & Fulfillment",
              desc: "Complete warehousing and dispatch solutions for streamlined logistics operations.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              className="p-10 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-600 text-base leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
