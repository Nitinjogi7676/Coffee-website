import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const userInfo = localStorage.getItem('coffee_haven_userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  });

  const login = async (email, password) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        setUser(data);
        localStorage.setItem('coffee_haven_userInfo', JSON.stringify(data));
        toast.success(`Welcome back, ${data.name}! Logged in as ${data.role === 'admin' ? 'Admin' : 'User'}`);
        return true;
      } else {
        toast.error(data.message || 'Login failed');
        return false;
      }
    } catch (error) {
      toast.error('Server error. Please try again later.');
      return false;
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        setUser(data);
        localStorage.setItem('coffee_haven_userInfo', JSON.stringify(data));
        toast.success(`Welcome back Admin, ${data.name}!`);
        return true;
      } else {
        toast.error(data.message || 'Login failed');
        return false;
      }
    } catch (error) {
      toast.error('Server error. Please try again later.');
      return false;
    }
  };

  const register = async (name, email, password, otp) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, otp })
      });
      const data = await res.json();

      if (res.ok) {
        // Do NOT log user in directly upon successful registration
        toast.success(`Account created! Please log in to continue.`);
        return true;
      } else {
        toast.error(data.message || 'Registration failed');
        return false;
      }
    } catch (error) {
      toast.error('Server error. Please try again later.');
      return false;
    }
  };

  const googleLogin = async (userInfo) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userInfo)
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        localStorage.setItem('coffee_haven_userInfo', JSON.stringify(data));
        toast.success(`Welcome back, ${data.name}!`);
        return data; // Return full object so Auth.jsx can parse .isAdmin
      } else {
        toast.error(data.message || 'Google Auth failed');
        return false;
      }
    } catch (error) {
      toast.error('Server error during Google Auth.');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('coffee_haven_userInfo');
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, googleLogin, adminLogin }}>
      {children}
    </AuthContext.Provider>
  );
};
