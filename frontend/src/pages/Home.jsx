import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import TrendingCategories from '../components/home/TrendingCategories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import BestSellers from '../components/home/BestSellers';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AboutSection from '../components/home/AboutSection';
import Testimonials from '../components/home/Testimonials';
import OfferSection from '../components/home/OfferSection';
import AnimatedSection from '../components/AnimatedSection';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen"
    >
      <HeroSection />
      
      <AnimatedSection><TrendingCategories /></AnimatedSection>
      <AnimatedSection><FeaturedProducts /></AnimatedSection>
      <AnimatedSection><BestSellers /></AnimatedSection>
      <AnimatedSection><WhyChooseUs /></AnimatedSection>
      <AnimatedSection><AboutSection /></AnimatedSection>
      <AnimatedSection><Testimonials /></AnimatedSection>
      <AnimatedSection><OfferSection /></AnimatedSection>
    </motion.div>
  );
};

export default Home;
