import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Chatbot = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Welcome to Coffee Haven. I am your personal AI Sommelier. How may I assist your coffee journey today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: userMessage, userName: user?.name })
      });
      
      const data = await res.json();
      if (res.ok) {
        setMessages(prev => [...prev, { text: data.reply, isBot: true }]);
      } else {
        setMessages(prev => [...prev, { text: "Sorry, I couldn’t find that. Try searching for coffee or browse our shop page.", isBot: true }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, I couldn’t find that. Try searching for coffee or browse our shop page.", isBot: true }]);
    }
    
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200] flex flex-col items-end">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
            className="bg-[#0D0D0D] rounded-[2rem] shadow-[0_30px_100px_rgba(0,0,0,1)] border border-white/10 w-[420px] max-w-[90vw] max-h-[85vh] mb-6 flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-black p-6 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center">
                  <Coffee size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="font-black text-white text-xl tracking-tight">AI Sommelier</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Active Now</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 bg-black/40 p-4 sm:p-6 overflow-y-auto min-h-0 h-[450px] max-h-[60vh] flex flex-col gap-6 custom-scrollbar scroll-smooth">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.isBot ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[85%] p-5 px-6 rounded-[1.5rem] text-[16px] leading-relaxed tracking-normal font-medium ${
                      msg.isBot 
                      ? 'bg-[#1A1A1A] text-white rounded-tl-none border border-white/5' 
                      : 'bg-white text-black rounded-tr-none'
                    }`}
                    style={{ whiteSpace: 'pre-wrap' }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#1A1A1A] text-white p-5 px-6 rounded-[1.5rem] rounded-tl-none border border-white/5 shadow-sm flex items-center gap-3">
                    <Loader2 size={20} className="animate-spin text-gray-400" />
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Consulting Roastery...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 bg-black border-t border-white/10 flex items-center gap-4">
              <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our coffee..." 
                className="flex-1 h-12 sm:h-14 px-4 sm:px-6 rounded-2xl bg-[#111111] border border-white/5 text-white text-base sm:text-lg focus:outline-none focus:border-white/20 transition-all placeholder:text-gray-600 font-medium"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit" 
                disabled={!input.trim() || isTyping}
                className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl bg-white text-black flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
              >
                <Send size={20} className="" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-20 h-20 rounded-[2rem] shadow-2xl flex items-center justify-center transition-all duration-500 transform relative overflow-hidden group border border-white/10
          ${isOpen ? 'bg-white text-black rotate-90' : 'bg-black text-white'}`}
      >
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={32} /> : <MessageCircle size={32} className="" />}
      </motion.button>

    </div>
  );
};

export default Chatbot;
