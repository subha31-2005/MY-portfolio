import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md shadow-lg border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <a href="/" className="text-2xl font-bold text-white">
              Subhamoy
            </a>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="/"
                className="text-white/70 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="/about"
                className="text-white/70 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                About
              </a>
              <a
                href="/services"
                className="text-white/70 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                Services
              </a>
              <a
                href="/projects"
                className="text-white/70 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                Projects
              </a>
              <a
                href="/contact"
                className="text-white/70 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-white/70 p-2"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
