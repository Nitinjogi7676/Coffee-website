import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Coffee Enthusiast",
    content: "The best roast I've had in years. The flavor profile of their single-origin beans is absolutely unparalleled.",
    rating: 5
  },
  {
    name: "Priya Varma",
    role: "Cafe Owner",
    content: "We've been sourcing our beans from Coffee Haven for our cafe, and our customers can't stop raving about it.",
    rating: 5
  },
  {
    name: "Vikram Malhotra",
    role: "Tech Consultant",
    content: "The aesthetic of the website matches the premium quality of their coffee. Highly recommended for true coffee lovers.",
    rating: 4
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-28 bg-black relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-gray-500 font-bold uppercase tracking-[0.5em] text-xs mb-10"
        >
          Testimonials
        </motion.h2>

        <div className="max-w-4xl mx-auto relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode='wait'>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="px-6"
            >
              <div className="text-white text-5xl md:text-7xl font-serif mb-10 opacity-20">"</div>
              <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-10 italic">
                {TESTIMONIALS[index].content}
              </p>
              <div className="flex flex-col items-center">
                <span className="text-white font-bold tracking-widest uppercase mb-2">
                  {TESTIMONIALS[index].name}
                </span>
                <span className="text-gray-500 text-sm italic">
                  {TESTIMONIALS[index].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-3 mt-16">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                index === i ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
