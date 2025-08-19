import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-dark text-light py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-full md:col-span-1">
          <h3 className="text-2xl font-bold text-primary mb-4">toko kelonton ajat</h3>
          <p className="text-sm">
            Menyediakan kebutuhan sehari-hari Anda dengan lengkap, segar, dan harga terjangkau.
            Pilihan terbaik untuk keluarga Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:text-primary transition-colors duration-300">Beranda</NavLink></li>
            <li><NavLink to="/about" className="hover:text-primary transition-colors duration-300">Tentang Kami</NavLink></li>
            <li><NavLink to="/services" className="hover:text-primary transition-colors duration-300">Layanan</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-primary transition-colors duration-300">Galeri</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-primary transition-colors duration-300">Kontak</NavLink></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Hubungi Kami</h4>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <MapPin size={18} className="text-primary" />
              <span>Jl. Contoh No. 123, Kota Fiktif</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={18} className="text-primary" />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={18} className="text-primary" />
              <span>info@tokokelontonajat.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-light hover:text-primary transition-colors duration-300">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light hover:text-primary transition-colors duration-300">
              <Instagram size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light hover:text-primary transition-colors duration-300">
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} toko kelonton ajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;