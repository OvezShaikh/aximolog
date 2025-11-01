import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-white text-2xl font-semibold mb-4">AximoLogistics</h2>
          <p className="text-sm leading-relaxed">
            Delivering excellence in logistics and supply chain management. 
            We ensure safe, fast, and reliable delivery services across regions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link to="/services" className="hover:text-blue-400 transition">Services</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="text-gray-300">Email:</span> support@aximologistics.com</li>
            <li><span className="text-gray-300">Phone:</span> +91 98765 43210</li>
            <li><span className="text-gray-300">Address:</span> Mumbai, India</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 transition text-lg"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400 transition text-lg"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-400 transition text-lg"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-400 transition text-lg"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-left text-sm">
        © {new Date().getFullYear()} <span className="text-white font-medium">AximoLogistics</span>. All rights reserved.
      </div>
    </footer>
  );
}
