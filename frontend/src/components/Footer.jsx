import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import logoImg from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-bg-main pt-16 pb-8 px-8 md:px-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo Area */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="Logo" className="w-24 h-24 object-cover rounded-full border-2 border-primary/50 shadow-md" />
              <div className="text-white text-4xl md:text-5xl font-bold">
                <span className="text-accent italic font-serif">Coffee</span>
                <span className="tracking-widest uppercase text-lg mt-1 block text-bg-main">Haven</span>
              </div>
            </div>
            <p className="text-base mt-4 text-bg-light/80">Experience rich aroma bold flavor delivered directly from to you.</p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-bg-light text-primary-dark flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-lg cursor-pointer">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg-light text-primary-dark flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-lg cursor-pointer">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg-light text-primary-dark flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-lg cursor-pointer">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white tracking-widest mb-6">NAVIGATION</h3>
            <ul className="space-y-4 text-base">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
            </ul>
          </div>

          {/* Cafes */}
          <div>
            <h3 className="text-white tracking-widest mb-6">CAFES</h3>
            <ul className="space-y-4 text-base">
              <li>Banglore</li>
              <li>Manglore</li>
              <li>Hubli</li>
              <li>Shivmogga</li>
              <li>Mysore</li>
              <li>Hassan</li>
            </ul>
          </div>

          {/* Contact / Company */}
          <div>
            <div className="mb-8">
              <h3 className="text-white tracking-widest mb-6">CONTACT</h3>
              <address className="not-italic text-base space-y-2">
                <p>Ground & 1st Floor,</p>
                <p>Nitesh Lexington Avenue,</p>
                <p># 72 Brigade Road,</p>
                <p>Bengaluru 560001</p>
                <p className="mt-4">+91 80 47108111</p>
                <p>orders@coffeemhaven.in</p>
              </address>
            </div>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-primary/30">
          <div>
            <h3 className="text-white tracking-widest mb-4">COMPANY</h3>
            <ul className="flex flex-wrap text-base gap-x-6 gap-y-2">
              <li><Link to="#" className="hover:text-white">Careers</Link></li>
              <li><Link to="#" className="hover:text-white">FAQ</Link></li>
              <li><Link to="#" className="hover:text-white">Newsroom</Link></li>
              <li><Link to="#" className="hover:text-white">Partner with Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white tracking-widest mb-4">POLICIES</h3>
            <ul className="flex flex-wrap text-base gap-x-6 gap-y-2">
              <li><Link to="#" className="hover:text-white">Terms & Condition</Link></li>
              <li><Link to="#" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-white">Shipping</Link></li>
              <li><Link to="#" className="hover:text-white">Return & Cancellations</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-bg-main/60 border-t border-primary/30 pt-6">
          <p>Coffee Haven © 2026 All Rights Reserved  •  Privacy Policy | Terms of Services | Shipping Policy | Refund Policy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
