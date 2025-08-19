import React from 'react';
import ServiceCard from '../components/ServiceCard';
import { servicesData } from '../utils/constants';
import { motion } from 'framer-motion';
import { Tag, CheckCircle } from 'lucide-react';

function Services() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        className="text-5xl font-bold text-center text-dark mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Layanan Kami
      </motion.h1>

      {/* Services Grid */}
      <section className="mb-16">
        <motion.h2
          className="text-3xl font-semibold text-primary mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Pilihan Lengkap untuk Kebutuhan Anda
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </section>

      {/* Pricing & Features */}
      <section className="bg-light p-8 rounded-lg shadow-lg">
        <motion.h2
          className="text-3xl font-semibold text-primary mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Harga Kompetitif & Fitur Unggulan
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pricing Info */}
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center text-2xl font-bold text-dark mb-4">
              <Tag size={32} className="text-accent mr-3" />
              Harga Terbaik
            </div>
            <p className="text-text mb-4">
              Kami berkomitmen untuk memberikan harga yang paling kompetitif untuk semua produk kami.
              Nikmati penawaran spesial dan diskon menarik setiap minggunya!
            </p>
            <ul className="list-disc list-inside text-text space-y-2">
              <li>Diskon khusus untuk pembelian grosir</li>
              <li>Promo mingguan untuk produk pilihan</li>
              <li>Program loyalitas pelanggan</li>
            </ul>
          </motion.div>

          {/* Key Features */}
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center text-2xl font-bold text-dark mb-4">
              <CheckCircle size={32} className="text-accent mr-3" />
              Fitur Utama
            </div>
            <p className="text-text mb-4">
              Kami tidak hanya menyediakan produk, tetapi juga pengalaman berbelanja yang superior dengan berbagai fitur unggulan.
            </p>
            <ul className="list-disc list-inside text-text space-y-2">
              <li>Produk selalu segar dan berkualitas</li>
              <li>Stok lengkap dan bervariasi</li>
              <li>Layanan pelanggan yang responsif</li>
              <li>Pengiriman cepat dan aman</li>
              <li>Pilihan pembayaran yang fleksibel</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;