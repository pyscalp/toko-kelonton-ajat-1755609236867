import React from 'react';
import ContactForm from '../components/ContactForm';
import MapEmbed from '../components/MapEmbed';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        className="text-5xl font-bold text-center text-dark mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hubungi Kami
      </motion.h1>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold text-primary mb-6">Kirim Pesan kepada Kami</h2>
          <ContactForm />
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold text-primary mb-6">Informasi Kontak</h2>
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <ul className="space-y-4 text-lg text-text">
              <li className="flex items-center">
                <MapPin size={24} className="text-accent mr-4 flex-shrink-0" />
                <span>Jl. Contoh No. 123, Kelurahan Maju, Kecamatan Jaya, Kota Fiktif, 12345</span>
              </li>
              <li className="flex items-center">
                <Phone size={24} className="text-accent mr-4 flex-shrink-0" />
                <span>(021) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={24} className="text-accent mr-4 flex-shrink-0" />
                <span>info@tokokelontonajat.com</span>
              </li>
              <li className="flex items-center">
                <Clock size={24} className="text-accent mr-4 flex-shrink-0" />
                <span>Senin - Sabtu: 08:00 - 20:00 WIB</span>
              </li>
            </ul>
          </div>
          <MapEmbed />
        </motion.div>
      </section>
    </div>
  );
}

export default Contact;