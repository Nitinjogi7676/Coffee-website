import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClass = variant === 'primary' ? 'button-primary' : 'button-secondary';
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={`${baseClass} ${className} relative overflow-hidden`} 
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
