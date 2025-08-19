import { Package, Truck, ShoppingCart, Users, Leaf, Clock, DollarSign, Award, MessageCircle, Image, Star } from 'lucide-react';

export const servicesData = [
  {
    title: 'Produk Segar Harian',
    description: 'Kami menyediakan buah, sayur, dan daging segar pilihan setiap hari langsung dari petani.',
    icon: Leaf,
    features: [
      'Buah & Sayur Organik',
      'Daging & Unggas Berkualitas',
      'Pengiriman Cepat',
    ],
  },
  {
    title: 'Kebutuhan Pokok Lengkap',
    description: 'Semua kebutuhan pokok seperti beras, minyak, gula, dan telur tersedia dengan harga terbaik.',
    icon: Package,
    features: [
      'Harga Bersaing',
      'Stok Selalu Ada',
      'Berbagai Merek Pilihan',
    ],
  },
  {
    title: 'Produk Rumah Tangga',
    description: 'Dari sabun cuci hingga alat kebersihan, kami punya semua yang Anda butuhkan untuk rumah.',
    icon: ShoppingCart,
    features: [
      'Pembersih Lantai',
      'Peralatan Dapur',
      'Perlengkapan Mandi',
    ],
  },
  {
    title: 'Layanan Antar Cepat',
    description: 'Tidak perlu keluar rumah, kami antar pesanan Anda dengan cepat dan aman sampai tujuan.',
    icon: Truck,
    features: [
      'Pengiriman Hari Yang Sama',
      'Area Pengiriman Luas',
      'Biaya Terjangkau',
    ],
  },
  {
    title: 'Harga Grosir & Eceran',
    description: 'Melayani pembelian dalam jumlah besar maupun kecil dengan harga yang kompetitif.',
    icon: DollarSign,
    features: [
      'Diskon Pembelian Grosir',
      'Fleksibel untuk Semua Kebutuhan',
      'Kemitraan Bisnis',
    ],
  },
  {
    title: 'Pelayanan Ramah',
    description: 'Tim kami siap membantu Anda dengan senyum dan solusi terbaik untuk setiap kebutuhan.',
    icon: Users,
    features: [
      'Staf Berpengalaman',
      'Respon Cepat',
      'Kepuasan Pelanggan Prioritas',
    ],
  },
];

export const testimonialsData = [
  {
    quote: 'Toko kelonton ajat selalu jadi pilihan utama saya. Produknya lengkap, segar, dan harganya sangat bersahabat!',
    author: 'Budi Santoso',
    title: 'Pelanggan Setia',
    rating: 5,
  },
  {
    quote: 'Pelayanan yang ramah dan cepat. Sangat membantu di tengah kesibukan saya. Terima kasih toko kelonton ajat!',
    author: 'Siti Aminah',
    title: 'Ibu Rumah Tangga',
    rating: 5,
  },
  {
    quote: 'Saya sering beli kebutuhan grosir di sini, harganya oke banget dan kualitasnya terjamin. Rekomended!',
    author: 'Joko Susilo',
    title: 'Pemilik Warung',
    rating: 4,
  },
];

export const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Produk Segar' },
  { src: '/images/gallery-2.svg', alt: 'Kebutuhan Dapur' },
  { src: '/images/gallery-3.svg', alt: 'Minuman Dingin' },
  { src: '/images/gallery-4.svg', alt: 'Snack & Jajanan' },
  { src: '/images/gallery-5.svg', alt: 'Produk Rumah Tangga' },
  { src: '/images/gallery-6.svg', alt: 'Lain-lain' },
  { src: '/images/gallery-1.svg', alt: 'Buah-buahan' },
  { src: '/images/gallery-2.svg', alt: 'Bumbu Dapur' },
  { src: '/images/gallery-3.svg', alt: 'Aneka Jus' },
];