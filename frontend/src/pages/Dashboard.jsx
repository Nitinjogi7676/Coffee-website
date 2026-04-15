import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import io from 'socket.io-client';
import OrderStepper from '../components/OrderStepper';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Review Form States
  const [reviewFormOpenFor, setReviewFormOpenFor] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    window.scrollTo(0, 0);

    const fetchMyOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/orders/user', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        const data = await res.json();
        
        if (res.ok) {
          setOrders(data);
        } else {
          toast.error(data.message || 'Failed to fetch orders');
        }
      } catch (error) {
        toast.error('Server connection error');
      }
      setLoading(false);
    };

    fetchMyOrders();

    // Socket.io Integration
    const socket = io('http://localhost:5000');
    socket.emit('setup', user._id);
    
    socket.on('orderStatusUpdated', (data) => {
      setOrders(prevOrders => prevOrders.map(o => 
        o._id === data.orderId ? { ...o, orderStatus: data.status } : o
      ));
      toast.success(`Order status updated to ${data.status}!`, { icon: '🚚' });
    });

    return () => {
      socket.disconnect();
    };
  }, [user, navigate]);

  const handleReviewSubmit = async (e, productId) => {
    e.preventDefault();
    if (!user) return;
    setReviewLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ rating, comment })
      });
      const data = await res.json();
      
      if (res.ok) {
        toast.success('Review submitted successfully!');
        setReviewFormOpenFor(null);
        setComment('');
        setRating(5);
      } else {
        toast.error(data.message || 'Failed to submit review');
      }
    } catch (error) {
      toast.error('Error submitting review');
    }
    setReviewLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-[140px] pb-16">
      <div className="container-custom max-w-5xl">
        
        {/* Profile Card */}
        <div className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-8 mb-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-white text-black rounded-full flex items-center justify-center text-4xl font-serif font-black shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="heading-lg text-white mb-2">Welcome, {user?.name}</h1>
            <p className="text-gray-400 text-lg">{user?.email}</p>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} className="px-6 py-3 border border-red-500/50 text-red-500 rounded-lg hover:bg-red-900/20 font-bold transition-colors">
            Logout
          </button>
        </div>

        {/* Order History */}
        <div>
          <h2 className="text-3xl font-bold font-serif text-white mb-6">Your Order History</h2>
          
          {loading ? (
             <div className="flex justify-center items-center py-20">
               <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
             </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20 bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333]">
              <h3 className="text-xl text-gray-400 mb-2">You haven't placed any orders yet.</h3>
              <button onClick={() => navigate('/products')} className="text-white hover:underline font-bold">Start Shopping</button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order._id} className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-6">
                  <div className="flex flex-wrap justify-between items-center border-b border-[#333333] pb-4 mb-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-400">Order ID</p>
                      <p className="font-bold font-mono text-xs md:text-sm text-white">{order._id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Date</p>
                      <p className="font-bold text-white">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Total</p>
                      <p className="font-bold text-white">Rs {order.totalAmount ? order.totalAmount.toFixed(2) : 0}</p>
                    </div>
                    <div className="w-full mt-8 mb-6 border-t border-[#333333] pt-6">
                       <OrderStepper currentStatus={order.orderStatus} />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {order.products?.map((item, idx) => (
                      <div key={idx} className="border border-[#333333] rounded-xl p-4 bg-[#111111]">
                        <div className="flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="font-bold text-white">{item.name}</h4>
                            <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <p className="font-bold text-white">Rs {(item.price * item.quantity).toFixed(2)}</p>
                            <button 
                               onClick={() => setReviewFormOpenFor(reviewFormOpenFor === item.productId ? null : item.productId)}
                               className="text-xs font-bold text-white border border-white px-3 py-1.5 rounded-lg hover:bg-white hover:text-black transition-colors">
                               {reviewFormOpenFor === item.productId ? 'Cancel' : 'Write Review'}
                            </button>
                          </div>
                        </div>

                        {/* Review Form Expansion */}
                        {reviewFormOpenFor === item.productId && (
                          <form onSubmit={(e) => handleReviewSubmit(e, item.productId)} className="mt-5 p-5 bg-[#1F1F1F] rounded-xl border border-[#333333] shadow-sm space-y-4">
                            <div>
                              <label className="block text-xs font-bold text-gray-400 mb-1">Rating</label>
                              <select 
                                value={rating} 
                                onChange={(e) => setRating(Number(e.target.value))}
                                className="w-full h-10 px-3 rounded-lg border border-[#333333] focus:outline-none focus:border-white text-sm font-bold bg-[#111111] text-white"
                              >
                                <option value="5">5 - Excellent</option>
                                <option value="4">4 - Very Good</option>
                                <option value="3">3 - Good</option>
                                <option value="2">2 - Fair</option>
                                <option value="1">1 - Poor</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-gray-400 mb-1">Comment</label>
                              <textarea 
                                required 
                                rows="3" 
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Share your experience about this coffee..." 
                                className="w-full p-3 rounded-lg border border-[#333333] focus:outline-none focus:border-white resize-none text-sm bg-[#111111] text-white placeholder:text-gray-500"
                              ></textarea>
                            </div>
                            <button disabled={reviewLoading} type="submit" className="w-full bg-white text-black py-2.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors shadow-md">
                              {reviewLoading ? 'Submitting...' : 'Submit Review'}
                            </button>
                          </form>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
