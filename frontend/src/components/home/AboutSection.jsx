import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AboutSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="about" className="bg-[#0A0A0A] py-28 flex items-center justify-center overflow-hidden">
      <div className="container-custom flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="heading-lg text-primary-dark mb-5 text-white">About Us</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-16 bg-accent"></div>
            <div className="w-2 h-2 rotate-45 bg-accent"></div>
            <div className="h-px w-16 bg-accent"></div>
          </div>
        </div>
        <motion.div
          layout
          onClick={() => setIsOpen(!isOpen)}
          className={`relative cursor-pointer transition-all duration-500 ease-in-out ${
            isOpen ? 'w-full max-w-5xl' : 'w-full max-w-md'
          }`}
        >
          {/* Card Wrapper */}
          <motion.div
            layout
            className="bg-[#111111] rounded-3xl border border-[#333333] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row h-auto min-h-[400px]"
          >
            {/* Left Side: Image / Card Front */}
            <motion.div 
              layout
              className={`relative overflow-hidden ${
                isOpen ? 'w-full md:w-1/2 h-[300px] md:h-auto' : 'w-full h-[400px]'
              }`}
            >
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800"
                alt="Coffee Shop"
                className="w-full h-full object-cover opacity-60"
              />
              {!isOpen && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-white text-6xl mb-4"
                  >
                    💌
                  </motion.div>
                  <h2 className="text-3xl font-serif font-bold text-white uppercase tracking-widest">Our Story</h2>
                  <p className="text-gray-400 mt-2 font-medium">Click to Open</p>
                </div>
              )}
            </motion.div>

            {/* Right Side: Content / Card Inside */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.5 }}
                  className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative"
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                    className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.3em] mb-4">Established 2010</h2>
                  <h3 className="text-4xl md:text-5xl font-black text-white mb-8 font-serif leading-tight">Crafted With Passion</h3>
                  
                  <p className="text-gray-400 leading-relaxed text-lg mb-8 italic">
                    "Every bean tells a story, and every cup is a new chapter in our journey of excellence."
                  </p>

                  <p className="text-gray-400 leading-relaxed">
                    Today was my first day of the internship. I attended the company orientation session where I was introduced to the team and got an overview of how the organization works. The mentors explained the goals of the project and what is expected from me during the internship period. I was also introduced to the technology stack that will be used, mainly AI integration and Frontend development using React JS. They explained how AI features will be connected to the frontend application.
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                     <div className="w-12 h-px bg-white/20"></div>
                     <span className="text-white font-serif italic text-xl">Coffee Haven Team</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 3D Depth Decoration */}
          {!isOpen && (
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-4 bg-white/5 blur-xl rounded-full -z-10"></div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
