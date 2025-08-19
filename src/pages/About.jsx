import React from 'react';
import { motion } from 'framer-motion';
import { Users, Lightbulb, Heart } from 'lucide-react';

function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        className="text-5xl font-bold text-center text-dark mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Tentang Kami
      </motion.h1>

      {/* Company Story */}
      <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
        <motion.h2
          className="text-3xl font-semibold text-primary mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Kisah Kami
        </motion.h2>
        <motion.p
          className="text-lg text-text leading-relaxed mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          toko kelonton ajat didirikan dengan satu visi sederhana: menjadi sumber terpercaya bagi kebutuhan sehari-hari masyarakat. Berawal dari sebuah toko kecil di sudut kota, kami tumbuh berkat kepercayaan pelanggan dan komitmen kami terhadap kualitas. Setiap produk yang kami tawarkan dipilih dengan cermat, memastikan Anda mendapatkan yang terbaik untuk keluarga Anda.
        </motion.p>
        <motion.p
          className="text-lg text-text leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Kami percaya bahwa berbelanja kebutuhan pokok haruslah mudah, menyenangkan, dan terjangkau. Itulah mengapa kami terus berinovasi dalam layanan dan memperluas jangkauan produk kami, sambil tetap menjaga hubungan personal dengan setiap pelanggan.
        </motion.p>
      </section>

      {/* Values & Mission */}
      <section className="mb-16">
        <motion.h2
          className="text-3xl font-semibold text-primary mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Nilai & Misi Kami
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Users size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold text-dark mb-2">Pelayanan Pelanggan</h3>
            <p className="text-text">Kami menempatkan pelanggan di hati setiap keputusan, memastikan pengalaman berbelanja yang menyenangkan dan memuaskan.</p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Lightbulb size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold text-dark mb-2">Kualitas & Kesegaran</h3>
            <p className="text-text">Kami berkomitmen menyediakan produk berkualitas tinggi dan segar, langsung dari sumber terpercaya.</p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Heart size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold text-dark mb-2">Komunitas</h3>
            <p className="text-text">Kami berupaya menjadi bagian integral dari komunitas, mendukung ekonomi lokal dan kesejahteraan bersama.</p>
          </motion.div>
        </div>
      </section>

      {/* Team Section Placeholder */}
      <section className="bg-light p-8 rounded-lg shadow-lg text-center">
        <motion.h2
          className="text-3xl font-semibold text-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Tim Kami
        </motion.h2>
        <motion.p
          className="text-lg text-text leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Di balik setiap senyum dan produk berkualitas, ada tim berdedikasi yang bekerja keras untuk Anda.
          Kami adalah keluarga yang bersemangat melayani kebutuhan Anda.
          (Foto tim akan ditambahkan di sini!)
        </motion.p>
      </section>
    </div>
  );
}

export default About;