// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

const sentence = "Kebutuhan Sehari-hari Anda, Lengkap dan Terjangkau!".split(" ");

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-green-50 to-blue-50">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80 opacity-90"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          {sentence.map((word, i) => (
            <motion.span
              key={word + i}
              variants={wordVariants}
              className="inline-block mr-2"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 opacity-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          toko kelonton ajat adalah pilihan terbaik untuk memenuhi segala kebutuhan rumah tangga Anda.
          Dari bahan makanan segar hingga produk kebersihan, semua ada di sini!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <Link to="/services">
            <Button variant="secondary" className="mr-4">
              Lihat Produk Kami
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Hubungi Kami
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;