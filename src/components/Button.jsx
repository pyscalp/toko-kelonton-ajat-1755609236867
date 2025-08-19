import React from 'react';
import { motion } from 'framer-motion';

function Button({ children, variant = 'primary', className = '', onClick, type = 'button' }) {
  let baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-green-600 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-dark hover:bg-yellow-600 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    case 'dark':
      variantClasses = 'bg-dark text-white hover:bg-gray-700 focus:ring-dark';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-green-600 focus:ring-primary';
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;