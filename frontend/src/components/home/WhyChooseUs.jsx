import React from 'react';
import { motion } from 'framer-motion';

const REASONS = [
  {
    title: 'Freshly Roasted',
    desc: 'This is very good roasted beans coffee in our industry which we sell in our shop will increase market',
    icon: '☕'
  },
  {
    title: 'Premium Beans',
    desc: 'This is very good roasted beans coffee in our industry which we sell in our shop will increase market',
    icon: '🌿'
  },
  {
    title: 'Fast Delivery',
    desc: 'This is very good roasted beans coffee in our industry which we sell in our shop will increase market',
    icon: '🚚'
  },
  {
    title: 'Sustainable Farming',
    desc: 'This is very good roasted beans coffee in our industry which we sell in our shop will increase market',
    icon: '🌍'
  }
];

const WhyChooseUs = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-6 font-serif"
          >
            Why Choose Our Coffee?
          </motion.h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-24 bg-white/20"></div>
            <div className="w-2 h-2 rotate-45 bg-white"></div>
            <div className="h-px w-24 bg-white/20"></div>
          </div>
        </div>

        <motion.div
          variants={containerVars}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
        >
          {REASONS.map((reason, idx) => (
            <motion.div
              key={idx}
              variants={itemVars}
              whileHover={{ y: -10 }}
              className="bg-[#111111] border border-[#222222] rounded-[2.5rem] p-10 text-center group hover:border-white/20 hover:shadow-[0_20px_50px_rgba(255,255,255,0.05)] transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-20 h-20 bg-[#1A1A1A] rounded-3xl flex items-center justify-center text-4xl mb-8 mx-auto border border-white/5 group-hover:bg-white group-hover:text-black transition-colors"
              >
                {reason.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-4 text-white font-serif">{reason.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
