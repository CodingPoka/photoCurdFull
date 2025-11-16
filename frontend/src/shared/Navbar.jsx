import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-2xl font-extrabold text-white tracking-wide">
            My<span className="text-yellow-400">App</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-base font-medium transition duration-200 ${
                  isActive
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
                    : "text-gray-100 hover:text-yellow-300"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/upload"
              className={({ isActive }) =>
                `text-base font-medium transition duration-200 ${
                  isActive
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
                    : "text-gray-100 hover:text-yellow-300"
                }`
              }
            >
              Upload
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-2xl focus:outline-none"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-700">
          <div className="flex flex-col px-4 py-3 space-y-2">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "text-yellow-400 bg-blue-900"
                    : "text-gray-100 hover:text-yellow-300 hover:bg-blue-900"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/upload"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "text-yellow-400 bg-blue-900"
                    : "text-gray-100 hover:text-yellow-300 hover:bg-blue-900"
                }`
              }
            >
              Upload
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
