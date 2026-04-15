import React, { useState, useEffect } from 'react';
import { User, Lock, Mail, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import loginImg from '../assets/Login.png';
import logoImg from '../assets/logo.png';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import toast from 'react-hot-toast';

const AuthContent = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // OTP States
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register, user, googleLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Don't auto-redirect here to avoid bouncing logic during logout
  }, []);

  const handleGoogleSuccess = async (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    const { name, email, picture } = decoded;
    const authData = await googleLogin({ name, email, picture });
    if (authData) {
      navigate(authData.isAdmin ? '/admin' : '/dashboard');
    }
  };

  const handleSendOtp = async () => {
    if (!email) return toast.error("Please enter your email address first!");
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Verification code sent to your email!");
        setOtpSent(true);
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
    } catch {
      toast.error("Network error sending OTP. Is your server running?");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    if (!otp) return toast.error("Please enter the 6-digit OTP!");
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Email successfully verified!");
        setOtpVerified(true);
        setOtpSent(false); // Hide OTP box
      } else {
        toast.error(data.message || "Invalid or Expired OTP");
      }
    } catch {
      toast.error("Network error verifying OTP.");
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      const success = await login(email, password);
      if (success) {
        navigate('/dashboard');
      }
    } else {
      if (!otpVerified) return toast.error("Please verify your email using OTP before signing up!");
      
      const success = await register(name, email, password, otp);
      if (success) {
        // Completely flip to the Login Modal so they are forced to log in
        setIsLogin(true);
        setPassword('');
        setOtp('');
        setOtpSent(false);
        setOtpVerified(false);
      }
    }
  };

  return (
    <div className="w-full min-h-screen flex bg-[#0A0A0A] font-serif relative">
      <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 z-0">
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent z-10 pointer-events-none"></div>
        <img src={loginImg} alt="Coffee Spread" className="w-full h-full object-cover object-[center_right] opacity-70" />
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center items-center py-16 px-8 relative z-20 bg-[#0A0A0A] min-h-screen border-r border-[#2A2A2A]">
        <div className="mb-8 rounded-[2rem] overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)] w-32 h-32 border border-[#333333] bg-[#111111] flex items-center justify-center">
          <img src={logoImg} alt="Coffee Haven" className="w-full h-full object-cover mix-blend-screen opacity-90" />
        </div>

        <div className="flex items-center gap-8 mb-8">
          <button onClick={() => setIsLogin(true)} className={`text-5xl md:text-6xl font-bold font-serif ${isLogin ? 'text-white' : 'text-gray-600 hover:text-white'} transition-colors`}>
            Login
          </button>
          <div className="h-12 w-px bg-[#333333]"></div>
          <button onClick={() => setIsLogin(false)} className={`text-5xl md:text-6xl font-bold font-serif ${!isLogin ? 'text-white' : 'text-gray-600 hover:text-white'} transition-colors`}>
            Sign Up
          </button>
        </div>

        <p className="text-gray-400 font-medium text-lg mb-8 font-sans text-center">
          {isLogin ? "Welcome back! Please Sign in to your account." : "Register below using OTP Native verification."}
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-[440px] font-sans flex flex-col items-center">
          
          <div className="w-full flex justify-center mb-8">
            <GoogleLogin 
              onSuccess={handleGoogleSuccess} 
              onError={() => toast.error('Google authorization failed')}
              width="440px"
              theme="outline"
              size="large"
              shape="pill"
            />
          </div>

          <div className="w-full flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#333333]"></div>
            <span className="text-gray-400 text-sm font-bold uppercase py-1">Or continue manually</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#333333]"></div>
          </div>

          <div className="w-full space-y-4">
            {!isLogin && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><User className="h-5 w-5 text-gray-500" /></div>
                <input required value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Full Name" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-gray-500" /></div>
              <input required value={email} onChange={(e) => setEmail(e.target.value)} disabled={otpSent || otpVerified} type="email" placeholder="Email Address" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm disabled:opacity-50" />
            </div>

            {/* OTP FLOW ENGINE */}
            {!isLogin && !otpSent && !otpVerified && (
              <button type="button" onClick={handleSendOtp} disabled={loading} className="w-full py-3 bg-transparent border border-[#333333] text-white font-bold font-serif rounded-lg hover:border-white transition-colors">
                {loading ? 'Processing...' : 'Send OTP to Email'}
              </button>
            )}

            {!isLogin && otpSent && (
              <div className="space-y-3 p-4 bg-[#111111] border border-[#333333] rounded-xl">
                <div className="flex gap-2">
                  <input required value={otp} onChange={(e) => setOtp(e.target.value)} maxLength="6" type="text" placeholder="Enter 6-Digit OTP" className="w-full h-12 px-4 bg-[#1A1A1A] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base tracking-widest text-center shadow-sm" />
                  <button type="button" onClick={handleVerifyOtp} disabled={loading} className="px-6 bg-white text-black rounded-lg font-bold hover:bg-gray-200">
                    {loading ? '...' : 'Verify'}
                  </button>
                </div>
                <p className="text-xs text-center text-gray-500">A 6-digit code was sent via Nodemailer to {email}. Valid for 5 minutes.</p>
              </div>
            )}

            {!isLogin && otpVerified && (
              <div className="w-full flex items-center justify-center gap-2 p-3 bg-green-900/30 border border-green-500/20 text-green-400 rounded-xl font-bold font-serif">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Email Verified Successfully
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-500" /></div>
              <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
            </div>

            {isLogin && (
              <div className="flex justify-end w-full mt-1">
                <button type="button" onClick={() => navigate('/forgot-password')} className="text-gray-400 hover:text-white text-sm font-semibold transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          <button type="submit" disabled={!isLogin && !otpVerified} className="w-full h-14 mt-6 rounded-xl bg-white text-black font-normal text-2xl font-serif shadow-xl hover:bg-gray-200 disabled:opacity-50 transition-colors">
            {isLogin ? "Login" : "Complete Registration"}
          </button>
        </form>
      </div>
    </div>
  );
};

const Auth = () => {
  // Try to load client ID from environment, with a fallback placeholder.
  // Warning: An invalid or disabled Client ID will cause "invalid_client" 401 Errors.
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "386861230489-qf235shm45isq10hgh4c1t25o2d30kio.apps.googleusercontent.com";
  
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <AuthContent />
    </GoogleOAuthProvider>
  );
};

export default Auth;
