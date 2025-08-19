// src/components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Home, Info, ShoppingCart, Image, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Beranda', path: '/', icon: Home },
  { name: 'Tentang Kami', path: '/about', icon: Info },
  { name: 'Layanan', path: '/services', icon: ShoppingCart },
  { name: 'Galeri', path: '/gallery', icon: Image },
  { name: 'Kontak', path: '/contact', icon: Mail },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { opacity: 1, x: "0%", transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, x: "100%", transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-primary hover:text-accent transition-colors duration-300">
          toko kelonton ajat
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-text hover:text-primary transition-colors duration-300 font-medium ${
                  isActive ? 'text-primary border-b-2 border-primary' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-text hover:text-primary focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={menuVariants}
              className="fixed inset-y-0 right-0 w-64 bg-white shadow-lg p-6 md:hidden flex flex-col space-y-6 z-50"
            >
              <div className="flex justify-end">
                <button onClick={toggleMenu} className="text-text hover:text-primary focus:outline-none">
                  <X size={28} />
                </button>
              </div>
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={toggleMenu}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 text-lg font-medium py-2 px-3 rounded-lg transition-colors duration-300 ${
                      isActive ? 'bg-primary text-white' : 'text-text hover:bg-light'
                    }`
                  }
                >
                  <link.icon size={20} />
                  <span>{link.name}</span>
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar;