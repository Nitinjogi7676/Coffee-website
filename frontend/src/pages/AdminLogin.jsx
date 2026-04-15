import React, { useState, useEffect } from 'react';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import loginImg from '../assets/Login.png';
import logoImg from '../assets/logo.png';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await adminLogin(email, password);
    if (success) {
      navigate('/admin');
    }
    setLoading(false);
  };

  return (
    <div className="w-full min-h-screen flex bg-[#0A0A0A] font-serif relative">
      <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 z-0">
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent z-10 pointer-events-none"></div>
        <img src={loginImg} alt="Coffee Spread" className="w-full h-full object-cover object-[center_right] opacity-70" />
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center items-center py-16 px-8 relative z-20 bg-[#0A0A0A] min-h-screen border-r border-[#2A2A2A]">
        
        <button 
          onClick={() => navigate('/')} 
          className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-sans"
        >
          <ArrowLeft className="w-5 h-5" />
          Home
        </button>

        <div className="mb-8 rounded-[2rem] overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)] w-32 h-32 border border-[#333333] bg-[#111111] flex items-center justify-center">
          <img src={logoImg} alt="Coffee Haven" className="w-full h-full object-cover mix-blend-screen opacity-90" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold font-serif text-white mb-4 transition-colors">
          Admin Login
        </h1>

        <p className="text-gray-400 font-medium text-lg mb-8 font-sans text-center">
          Secure access portal for administrators.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-[440px] font-sans flex flex-col items-center">
          
          <div className="w-full space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-gray-500" /></div>
              <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Admin Email" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-500" /></div>
              <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full h-14 mt-6 rounded-xl bg-white text-black font-normal text-2xl font-serif shadow-xl hover:bg-gray-200 disabled:opacity-50 transition-colors">
            {loading ? "Verifying..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
