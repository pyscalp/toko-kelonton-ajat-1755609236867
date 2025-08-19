import React from 'react';
import GalleryGrid from '../components/GalleryGrid';
import { galleryImages } from '../utils/constants';
import { motion } from 'framer-motion';

function Gallery() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        className="text-5xl font-bold text-center text-dark mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Galeri Kami
      </motion.h1>

      <section className="mb-12 text-center">
        <motion.p
          className="text-lg text-text max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Jelajahi berbagai produk dan suasana toko kelonton ajat melalui koleksi foto kami.
          Kami bangga dengan kualitas dan kelengkapan yang kami tawarkan.
        </motion.p>
        {/* Simple Category Filter Placeholder */}
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="px-5 py-2 rounded-full bg-primary text-white hover:bg-green-600 transition-colors duration-300">Semua</button>
          <button className="px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300">Produk Segar</button>
          <button className="px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300">Kebutuhan Pokok</button>
          <button className="px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300">Toko</button>
        </motion.div>
      </section>

      <GalleryGrid images={galleryImages} />
    </div>
  );
}

export default Gallery;