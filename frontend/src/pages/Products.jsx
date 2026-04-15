import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

const fetchProducts = async () => {
  const res = await fetch('http://localhost:5000/api/products');
  if (!res.ok) throw new Error('API Error');
  const data = await res.json();
  return data.map(p => ({ ...p, id: p._id }));
};

const flashVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { 
    opacity: [0, 1, 0, 0], 
    scale: [0.5, 3, 5, 5],
    transition: { 
      duration: 1.2,
      times: [0, 0.3, 0.8, 1],
      ease: "easeOut"
    } 
  }
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.25
    }
  }
};

const getCardVariant = (idx) => {
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  const centerCol = 1.5; 
  const centerRow = 1; 

  const startX = (centerCol - col) * 80;
  const startY = (centerRow - row) * 80;
  
  const rotateStart = (idx % 2 === 0 ? 1 : -1) * (15 + Math.random() * 20);

  return {
    hidden: { 
      opacity: 0, 
      x: startX, 
      y: startY, 
      scale: 0.3, 
      rotateZ: rotateStart,
      filter: "blur(20px)"
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0, 
      scale: 1, 
      rotateZ: 0,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        damping: 12, 
        stiffness: 90, 
        mass: 0.8
      } 
    }
  };
};

const Products = () => {
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [keyword]);

  const { data: allProducts = [], isLoading: loading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Client-side filtering
  const products = allProducts
    .filter(p => {
      if (category && p.category !== category) return false;
      if (debouncedKeyword && !p.name.toLowerCase().includes(debouncedKeyword.toLowerCase()) && !p.description.toLowerCase().includes(debouncedKeyword.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'priceLow') return a.price - b.price;
      if (sort === 'priceHigh') return b.price - a.price;
      return 0;
    });

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-bg-light pt-[140px] pb-12"
    >
      <div className="container-custom">
        <div className="text-center mb-10">
          <h1 className="heading-lg text-primary-dark mb-2">Shop Our Collections</h1>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-16 bg-accent"></div>
            <div className="w-2 h-2 rotate-45 bg-accent"></div>
            <div className="h-px w-16 bg-accent"></div>
          </div>

          {/* Search & Filter Modules */}
          <div className="flex justify-center flex-wrap gap-4 mb-10 w-full max-w-4xl mx-auto">
            {/* Search Input */}
            <div className="relative w-full md:w-auto md:flex-1">
              <input
                type="text"
                placeholder="Search for your favorite coffee..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-full border border-[#333333] tracking-wider text-white bg-[#111111] focus:outline-none focus:border-white shadow-sm placeholder:text-gray-500"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>

            {/* Category Filter */}
            <div className="w-full md:w-auto relative group">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-12 px-6 pr-10 rounded-full border border-[#333333] bg-[#111111] focus:outline-none focus:border-white shadow-[0_0_15px_rgba(255,255,255,0.02)] font-bold text-lg text-white appearance-none cursor-pointer hover:bg-[#1A1A1A] transition-colors"
              >
                <option value="">All Categories</option>
                <option value="Trending">Trending</option>
                <option value="BestSeller">Best Sellers</option>
                <option value="Featured">Featured</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            {/* Sort Order */}
            <div className="w-full md:w-auto relative group">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full h-12 px-6 pr-10 rounded-full border border-[#333333] bg-[#111111] focus:outline-none focus:border-white shadow-[0_0_15px_rgba(255,255,255,0.02)] font-bold text-lg text-white appearance-none cursor-pointer hover:bg-[#1A1A1A] transition-colors"
              >
                <option value="">Sort By Defaults</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-[#8B5A33] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl shadow-sm border border-bg-main">
            <h2 className="text-2xl text-text-secondary mb-2">No products found</h2>
            <p className="text-text-muted">Try adjusting your search criteria!</p>
          </div>
        ) : (
          <motion.div
            layout
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative"
          >
            {/* Cinematic Flash Effect */}
            <motion.div 
               variants={flashVariants}
               className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center"
            >
               <div className="w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.8)_0%,_rgba(255,215,0,0.4)_30%,_transparent_70%)] mix-blend-screen rounded-full"></div>
            </motion.div>

            <AnimatePresence>
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  variants={getCardVariant(idx)}
                  className="will-change-transform"
                >
                  <ProductCard {...product} disableInternalAnimation={true} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Products;
