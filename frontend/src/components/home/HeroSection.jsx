import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import cofVideo from '../../assets/cof new.mp4';

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const wordVars = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)", scale: 0.9 },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const titleWords = "Freshly Brewed Coffee Everyday.".split(' ');

  return (
    <section ref={ref} id="hero" className="relative min-h-[100vh] flex items-center bg-[#111111] overflow-hidden pt-28 pb-16">

      {/* Subtle Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -top-32 -left-32 w-96 h-96 bg-[#FFFFFF]/10 blur-[130px] rounded-full z-0 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-white/5 blur-[150px] rounded-full z-0 pointer-events-none -translate-y-1/2"
      />

      <motion.div style={{ y: textY, opacity: opacityFade }} className="container-custom relative z-20 w-full flex flex-col lg:flex-row items-center gap-16 justify-between">

        {/* Left Side: Content */}
        <div className="w-full lg:w-1/2 z-10 text-center lg:text-left">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-center lg:justify-start gap-3 mb-6"
          >
            <span className="w-10 h-0.5 bg-[#FFFFFF] shadow-[0_0_10px_rgba(212,175,55,0.8)]"></span>
            <span className="text-[#FFFFFF] font-bold tracking-[0.2em] uppercase text-sm drop-shadow-sm">Ethically Sourced Beans</span>
          </motion.div>

          <motion.h1
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight font-serif flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2"
          >
            {titleWords.map((word, i) => (
              <motion.span key={i} variants={wordVars} className={i === 2 ? 'text-[#FFFFFF]' : ''}>
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light tracking-wide drop-shadow-md"
          >
            Discover single-origin coffees roasted to perfection in small batches for exceptional flavor. Experience the journey from bean to cup with our master roasters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
            className="flex flex-wrap gap-4 items-center justify-center lg:justify-start"
          >
            <a href="#categories">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(212, 175, 55, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden bg-transparent border border-[#333333] hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10 text-white font-medium text-sm py-3 px-8 rounded-full transition-all duration-300"
              >
                Explore Our Blends
              </motion.button>
            </a>

            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border border-[#1A1A1A] hover:border-gray-500 text-gray-400 font-medium text-sm py-3 px-8 rounded-full transition-all duration-300"
              >
                Visit Our Cafe
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Right Side: Animated Video */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end perspective-[1000px]">
          <motion.div
            initial={{ opacity: 0, rotateY: 15, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md lg:max-w-xl aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center"
              src={cofVideo}
            />
            {/* Internal overlay gradient for smooth blending */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60"></div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
};

export default HeroSection;
