import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../Button';
import toast from 'react-hot-toast';

const OfferSection = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message })
      });
      const data = await res.json();
      
      if (res.ok) {
        setIsSuccess(true);
        toast.success(data.message || 'Message sent successfully!');
        setEmail('');
        setMessage('');
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        toast.error(data.message || 'Failed to send message');
      }
    } catch (error) {
      toast.error('Server error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <section id="offers" className="py-28 bg-[#0A0A0A] relative overflow-hidden flex items-center border-t border-[#2A2A2A]">
      <div className="container-custom relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          
          {/* Left Side: Coffee imagery with Parallax */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] hidden md:block"
          >
            <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-white/5 rounded-full blur-[120px]" />
            <motion.img 
              animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=500" 
              alt="Coffee beans" 
              className="absolute top-0 left-0 w-80 h-96 object-cover rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-20 border border-white/10"
            />
            <motion.img 
              animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400" 
              alt="Coffee cup" 
              className="absolute bottom-4 right-8 w-72 h-56 object-cover rounded-3xl border-[12px] border-[#111111] shadow-2xl z-30"
            />
          </motion.div>

          {/* Right Side: Animated Form */}
          <div className="max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.4em] mb-4">Connect With Us</h2>
              <h3 className="text-4xl md:text-6xl font-black text-white mb-8 font-serif leading-tight">Get in Touch</h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed font-light">
                Join our exclusive roastery circle. Be the first to know about new single-origin releases and brewing workshops.
              </p>
            </motion.div>

            <AnimatePresence mode='wait'>
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div className="relative group">
                    <input 
                      type="email" 
                      id="email"
                      value={email}
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      className="peer w-full bg-[#111111] border border-[#222222] text-white p-5 rounded-2xl focus:outline-none focus:border-white transition-all duration-300 placeholder-transparent"
                      placeholder="Email Address"
                    />
                    <label 
                      htmlFor="email"
                      className="absolute left-5 top-5 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-3 peer-focus:left-4 peer-focus:text-xs peer-focus:text-white peer-focus:bg-[#0A0A0A] peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white peer-[:not(:placeholder-shown)]:bg-[#0A0A0A] peer-[:not(:placeholder-shown)]:px-2"
                    >
                      Email Address
                    </label>
                  </div>

                  <div className="relative group">
                    <textarea 
                      id="message"
                      required 
                      rows="4" 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="peer w-full bg-[#111111] border border-[#222222] text-white p-5 rounded-2xl focus:outline-none focus:border-white transition-all duration-300 resize-none placeholder-transparent"
                      placeholder="Your Message"
                    ></textarea>
                    <label 
                      htmlFor="message"
                      className="absolute left-5 top-5 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-3 peer-focus:left-4 peer-focus:text-xs peer-focus:text-white peer-focus:bg-[#0A0A0A] peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white peer-[:not(:placeholder-shown)]:bg-[#0A0A0A] peer-[:not(:placeholder-shown)]:px-2"
                    >
                      Your Message
                    </label>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02, boxShadow: "0_0_20px_rgba(255,255,255,0.1)" }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading} 
                    type="submit" 
                    className="w-full bg-white text-black font-bold py-5 rounded-2xl transition-all duration-300 flex justify-center items-center text-lg"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    ) : 'Send Invitation'}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 border border-white/10 p-12 rounded-[2rem] text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                    className="text-6xl mb-6"
                  >
                    ✨
                  </motion.div>
                  <h4 className="text-2xl font-bold text-white mb-2">Message Delivered</h4>
                  <p className="text-gray-400">Our team will get back to you shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
