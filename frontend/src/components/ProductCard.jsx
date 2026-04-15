import React, { useRef } from 'react';
import Button from './Button';
import RatingStars from './RatingStars';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ProductCard = ({ id, image, name, price, description, rating, stock, disableInternalAnimation }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (stock > 0) {
      addToCart({ id, image, name, price });
    }
  };

  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(disableInternalAnimation ? {} : {
        initial: { opacity: 0, y: 50, scale: 0.95 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      })}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="card text-center relative group overflow-hidden flex flex-col h-full bg-[#1F1F1F] rounded-[2rem] border border-[#2A2A2A] hover:border-white/20 hover:shadow-[0_10px_40px_rgba(255,255,255,0.1)] transition-all duration-[400ms] hover:-translate-y-1.5 hover:scale-[1.02] will-change-transform"
    >
      <div style={{ transform: "translateZ(30px)" }} className="flex-1 flex flex-col z-10 w-full p-4">
        <Link to={`/products/${id}`} className="block flex-1 flex flex-col">
          <div className="bg-[#111111] rounded-2xl p-0 mb-5 h-56 flex items-center justify-center shrink-0 overflow-hidden relative group/img">

            {/* Quick Overlay Action */}
            <div className="absolute inset-0 bg-black/40 z-20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
              <span className="bg-white text-black font-bold text-xs uppercase px-4 py-2 rounded-full cursor-pointer hover:scale-105 transition-transform shadow-lg">Quick View</span>
            </div>

            {stock === 0 && (
              <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center backdrop-blur-[2px]">
                <span className="bg-[#111111] border border-white/20 text-white font-bold px-4 py-1.5 text-sm shadow-2xl rotate-12 uppercase tracking-widest">Sold Out</span>
              </div>
            )}
            <img src={image || '/placeholder-coffee.png'} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-[1.15]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1 tracking-wide">{name}</h3>
          {rating && <div className="flex justify-center mb-2"><RatingStars rating={rating} /></div>}
          {description && <p className="text-sm text-gray-400 mb-2 line-clamp-2">{description}</p>}
          <p className="font-bold text-lg text-white mt-auto tracking-widest">Rs {price}</p>
        </Link>
        <div className="mt-4 pt-4 flex flex-col border-t border-[#2A2A2A] items-center w-full gap-2 relative">
          {stock > 0 && stock <= 3 && (
            <span className="absolute -top-7 text-[10px] font-bold text-gray-300 bg-[#111111] border border-white/10 px-3 rounded-full py-0.5 animate-pulse shadow-sm">
              Only {stock} items left!
            </span>
          )}
          {stock === 0 ? (
            <Button disabled className="w-[80%] max-w-[200px] opacity-50 cursor-not-allowed bg-transparent border border-gray-600 text-gray-400">Out of Stock</Button>
          ) : (
            <Button onClick={handleAddToCart} className="w-[80%] max-w-[200px] bg-white text-black hover:bg-black hover:text-white border border-white">Add to Cart</Button>
          )}
        </div>
      </div>

      {/* Dynamic Glow Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at center, rgba(255, 255, 255, 0.05) 0%, transparent 60%)"
        }}
      />
    </motion.div>
  );
};

export default ProductCard;
