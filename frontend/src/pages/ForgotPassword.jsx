import React, { useState } from 'react';
import { Mail, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import loginImg from '../assets/Login.png';
import logoImg from '../assets/logo.png';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email address!");
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "OTP sent successfully!");
        setStep(2);
      } else {
        toast.error(data.message || "User not found or failed to send OTP");
      }
    } catch {
      toast.error("Network error sending OTP. Is your server running?");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error("Please enter the 6-digit OTP!");
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/verify-reset-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("OTP verified successfully!");
        setStep(3);
      } else {
        toast.error(data.message || "Invalid or Expired OTP");
      }
    } catch {
      toast.error("Network error verifying OTP.");
    }
    setLoading(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) return toast.error("Please fill in both password fields");
    if (newPassword !== confirmPassword) return toast.error("Passwords do not match!");
    if (newPassword.length < 6) return toast.error("Password must be at least 6 characters");
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword, confirmPassword })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Password reset successfully! Please login.");
        navigate('/auth');
      } else {
        toast.error(data.message || "Failed to reset password");
      }
    } catch {
      toast.error("Network error during password reset.");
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
          onClick={() => navigate('/auth')} 
          className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-sans"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Login
        </button>

        <div className="mb-8 rounded-[2rem] overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)] w-32 h-32 border border-[#333333] bg-[#111111] flex items-center justify-center">
          <img src={logoImg} alt="Coffee Haven" className="w-full h-full object-cover mix-blend-screen opacity-90" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold font-serif text-white mb-4 transition-colors">
          Reset Password
        </h1>

        <p className="text-gray-400 font-medium text-lg mb-8 text-center max-w-sm">
          {step === 1 && "Enter your registered email address to receive an OTP code."}
          {step === 2 && "Enter the 6-digit verification code sent to your email."}
          {step === 3 && "Create a new strong password for your account."}
        </p>

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="w-full max-w-[440px] font-sans flex flex-col items-center">
            <div className="w-full space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email Address" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full h-14 mt-6 rounded-xl bg-white text-black flex items-center justify-center font-normal text-xl font-serif shadow-xl hover:bg-gray-200 disabled:opacity-50 transition-colors">
              {loading ? "Sending..." : "Send Verification Code"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="w-full max-w-[440px] font-sans flex flex-col items-center">
            <div className="w-full flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-green-900/30 flex items-center justify-center border border-green-500/20">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
            </div>
            <div className="w-full space-y-4">
              <div className="relative">
                <input required value={otp} onChange={(e) => setOtp(e.target.value)} maxLength="6" type="text" placeholder="Enter 6-Digit OTP" className="w-full h-14 px-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-2xl tracking-[0.5em] text-center shadow-sm" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full h-14 mt-6 rounded-xl bg-white text-black flex items-center justify-center font-normal text-xl font-serif shadow-xl hover:bg-gray-200 disabled:opacity-50 transition-colors">
              {loading ? "Verifying..." : "Verify OTP Code"}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="w-full max-w-[440px] font-sans flex flex-col items-center">
            <div className="w-full space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" placeholder="New Password" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder="Confirm New Password" className="w-full h-14 pl-14 pr-4 bg-[#111111] text-white border border-[#333333] rounded-lg focus:outline-none focus:border-white font-bold text-base shadow-sm" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full h-14 mt-6 rounded-xl bg-white text-black flex items-center justify-center font-normal text-xl font-serif shadow-xl hover:bg-gray-200 disabled:opacity-50 transition-colors">
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default ForgotPassword;
