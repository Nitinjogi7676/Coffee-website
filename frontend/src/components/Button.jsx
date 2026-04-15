import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', disabled, type = 'button', ...props }) => {
  const baseStyles = 'rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center px-8 py-3 min-w-[140px] text-lg hover:shadow-lg relative overflow-hidden';

  const variants = {
    primary: 'bg-[#8B5A33] text-white hover:bg-[#6B3E26]',
    secondary: 'bg-white border-2 border-[#8B5A33] text-[#8B5A33] hover:bg-gray-50',
    outline: 'border-2 border-[#8B5A33] text-[#8B5A33] hover:bg-[#8B5A33] hover:text-white',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
