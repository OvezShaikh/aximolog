import { useState } from "react";
import { Link } from "react-router-dom";
import { images } from "../constants/images";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md py-4 fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src={images.logo}
            alt="MyWebsite Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 justify-center items-center">
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
          <Link to="/about" className="hover:text-blue-500 transition">About</Link>
          <Link to="/services" className="hover:text-blue-500 transition">Services</Link>
          <Link to="/contact" className="hover:text-blue-500 transition">Contact</Link>
          <Link to="/login" className="hover:text-blue-500 transition">Login</Link>
          <Link
            to="/register"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-3xl text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
{menuOpen && (
  <div
    className="md:hidden bg-white shadow-lg rounded-b-2xl py-6 px-8 space-y-4 text-center border-t border-gray-100 animate-slideDown"
  >
    <Link
      to="/"
      className="block text-gray-700 hover:text-blue-600 text-lg font-medium transition-colors duration-200"
      onClick={() => setMenuOpen(false)}
    >
      Home
    </Link>
    <Link
      to="/about"
      className="block text-gray-700 hover:text-blue-600 text-lg font-medium transition-colors duration-200"
      onClick={() => setMenuOpen(false)}
    >
      About
    </Link>
    <Link
      to="/services"
      className="block text-gray-700 hover:text-blue-600 text-lg font-medium transition-colors duration-200"
      onClick={() => setMenuOpen(false)}
    >
      Services
    </Link>
    <Link
      to="/contact"
      className="block text-gray-700 hover:text-blue-600 text-lg font-medium transition-colors duration-200"
      onClick={() => setMenuOpen(false)}
    >
      Contact
    </Link>
    <Link
      to="/login"
      className="block text-gray-700 hover:text-blue-600 text-lg font-medium transition-colors duration-200"
      onClick={() => setMenuOpen(false)}
    >
      Login
    </Link>

    <Link
      to="/register"
      className="block bg-blue-500 text-white font-semibold text-lg px-5 py-2.5 rounded-full hover:bg-blue-600 transition-all duration-200 shadow-sm mx-auto w-2/3"
      onClick={() => setMenuOpen(false)}
    >
      Register
    </Link>
  </div>
)}

    </nav>
  );
}
