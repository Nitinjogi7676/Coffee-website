import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavLinkClass = (path, isHash = false) => {
    let isActive = false;
    
    if (isHash) {
      isActive = location.hash === path || (path === '/#hero' && location.pathname === '/' && location.hash === '');
    } else {
      isActive = location.pathname === path;
    }

    return `text-lg font-medium transition-all duration-300 relative py-2 ${
      isActive 
        ? 'text-[#FFFFFF] font-bold' 
        : 'text-gray-200 hover:text-[#FFFFFF]'
    }`;
  };

  const isLinkActive = (path, isHash = false) => {
    if (isHash) return location.hash === path || (path === '/#hero' && location.pathname === '/' && location.hash === '');
    return location.pathname === path;
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-between items-center px-4 md:px-12 lg:px-24 ${
        scrolled 
        ? 'py-3 bg-[#0a0a0a]/80 backdrop-blur-xl shadow-lg border-b border-white/10' 
        : 'py-6 bg-transparent'
      }`}
    >
      {/* Logo Area */}
      <Link to="/" className="flex items-center gap-3">
        <img src={logoImg} alt="Coffee Haven Logo" className="w-20 h-20 object-cover rounded-full border-2 border-primary shadow-sm" />
        <span className="font-serif font-bold text-white text-3xl leading-none">
          Coffee<br /><span className="text-[#FFFFFF] text-2xl">Haven</span>
        </span>
      </Link>


      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-8">
        {[
          { text: 'Home', path: '/#hero', hash: true },
          { text: 'Offers', path: '/#offers', hash: true },
          { text: 'Shop', path: '/products', hash: false },
          { text: 'Categories', path: '/#categories', hash: true },
          { text: 'Featured', path: '/#featured', hash: true },
          { text: 'Best seller', path: '/#bestseller', hash: true },
          { text: 'About', path: '/#about', hash: true }
        ].map((item, idx) => {
           const active = isLinkActive(item.path, item.hash);
           const Tag = item.hash ? 'a' : Link;
           return (
             <Tag key={idx} to={item.hash ? undefined : item.path} href={item.hash ? item.path : undefined} className={getNavLinkClass(item.path, item.hash)}>
                {item.text}
                {active && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute left-0 -bottom-1 w-full h-0.5 bg-[#FFFFFF] rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
             </Tag>
           );
        })}
      </div>

      {/* Icons */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            {user.role === 'admin' && (
              <Link to="/admin" className="text-sm font-bold bg-[#FFFFFF] text-black hover:bg-white transition-colors hidden md:block px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                Admin
              </Link>
            )}
            <Link to="/dashboard" className="text-sm font-bold text-white hover:text-[#FFFFFF] hidden md:block transition-colors">
              Hi, {user.name.split(' ')[0]}
            </Link>
            <button onClick={() => { logout(); navigate('/'); }} className="hidden md:block p-2 hover:bg-white/10 text-red-400 rounded-full transition-colors font-semibold text-sm">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/auth" className="p-2 hover:bg-white/10 rounded-full transition-colors relative group">
            <User className="w-6 h-6 text-gray-200 group-hover:text-white transition-colors" />
          </Link>
        )}
        
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search className="w-6 h-6 text-gray-200 hover:text-white" />
        </button>
        <Link to="/cart" className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
          <ShoppingCart className="w-6 h-6 text-gray-200 hover:text-white" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-[#333333] text-white text-xs font-bold flex items-center justify-center rounded-full transform translate-x-1/4 -translate-y-1/4 shadow-sm border-2 border-white">
              {cartCount}
            </span>
          )}
        </Link>
        <button 
          className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-white/10 shadow-xl lg:hidden overflow-hidden flex flex-col"
          >
            <div className="flex flex-col p-6 gap-4">
              {[
                { text: 'Home', path: '/#hero', hash: true },
                { text: 'Offers', path: '/#offers', hash: true },
                { text: 'Shop', path: '/products', hash: false },
                { text: 'Categories', path: '/#categories', hash: true },
                { text: 'Featured', path: '/#featured', hash: true },
                { text: 'Best seller', path: '/#bestseller', hash: true },
                { text: 'About', path: '/#about', hash: true }
              ].map((item, idx) => {
                 const active = isLinkActive(item.path, item.hash);
                 const Tag = item.hash ? 'a' : Link;
                 return (
                   <Tag 
                     key={idx} 
                     to={item.hash ? undefined : item.path} 
                     href={item.hash ? item.path : undefined} 
                     className={`text-xl font-medium py-2 border-b border-white/5 ${active ? 'text-white font-bold' : 'text-gray-400'}`}
                     onClick={() => setIsMobileMenuOpen(false)}
                   >
                     {item.text}
                   </Tag>
                 );
              })}

              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-white py-2 border-b border-white/5">
                    Dashboard
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-[#FFFFFF] py-2 border-b border-white/5">
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); navigate('/'); }} className="text-left text-xl font-medium text-red-500 py-2">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-white py-2">
                  Login / Sign Up
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
