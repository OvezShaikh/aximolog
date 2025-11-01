// src/pages/AboutPage.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 overflow-hidden w-full mt-12">
      <Navbar />
      
      {/* About Section */}
      <section className="w-full py-20 px-8 md:px-20 lg:px-32 text-left">
        <h1 className="text-5xl font-bold mb-8 text-gray-800 text-center">
          About Us
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed max-w-5xl mx-auto">
          We are a logistics company dedicated to simplifying supply chain
          management through innovation and technology. Our mission is to deliver
          excellence at every step of the journey. From warehousing to dispatch,
          we ensure efficiency, transparency, and precision in every operation.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-700">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To revolutionize logistics through automation and data-driven
              solutions, making global trade seamless and accessible.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-blue-700">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To empower businesses by offering smart, scalable, and reliable
              supply chain management systems tailored to their needs.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
