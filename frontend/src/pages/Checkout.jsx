import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  // Form Fields
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('India');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      toast.error('You must be logged in to checkout');
      navigate('/auth');
    } else if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [user, navigate, cartItems]);

  const taxPrice = cartTotal * 0.05; // 5% tax
  const shippingPrice = 0; // Free shipping
  const totalPrice = cartTotal + taxPrice + shippingPrice;

  // Load Razorpay Script dynamically
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formattedItems = cartItems.map(item => ({
        productId: item.id || item._id,
        name: item.name || item.title,
        image: item.image,
        price: item.price,
        quantity: item.quantity
      }));

      const orderPayload = {
        products: formattedItems,
        userDetails: { 
          name: user.name, 
          email: user.email, 
          address: `${address}, ${city}, ${postalCode}, ${country}` 
        },
        paymentMethod,
        totalAmount: totalPrice
      };

      if (paymentMethod === 'Cash on Delivery') {
        // Direct COD handling
        const res = await fetch('http://localhost:5000/api/orders', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify(orderPayload)
        });

        const data = await res.json();

        if (res.ok) {
          clearCart();
          toast.success(`Order placed successfully via COD!`);
          navigate('/dashboard');
        } else {
          toast.error(data.message || 'Error placing order');
        }
        setLoading(false);
      } else {
        // Razorpay Online Payment Flow
        const resLoaded = await loadRazorpay();
        if (!resLoaded) {
          toast.error('Razorpay SDK failed to load. Are you online?');
          setLoading(false);
          return;
        }

        // 1. Create Razorpay Order on our backend
        const orderRes = await fetch('http://localhost:5000/api/orders/razorpay', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify({ amount: totalPrice })
        });
        
        const orderData = await orderRes.json();
        
        if (!orderRes.ok) {
          toast.error('Failed to initialize Razorpay payment session');
          setLoading(false);
          return;
        }

        // 2. Open Razorpay secure widget
        const options = {
          key: 'rzp_test_SXkzntLpJPAGhP',
          amount: orderData.amount,
          currency: orderData.currency,
          name: 'Coffee Haven',
          description: 'Payment for your amazing coffee order',
          image: '/apple-touch-icon.png',
          order_id: orderData.id,
          handler: async function (response) {
            // 3. Verify Razorpay payload natively on Backend and exclusively store if verification checks out
            try {
              const verifyRes = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({
                  ...orderPayload,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpaySignature: response.razorpay_signature
                })
              });
              
              const verifyData = await verifyRes.json();
              if (verifyRes.ok) {
                clearCart();
                toast.success('Payment verified successfully! Order saved.');
                navigate('/dashboard');
              } else {
                toast.error(verifyData.message || 'Security Signature Failed');
              }
            } catch (error) {
              toast.error('Critial verification block error');
            }
          },
          prefill: {
            name: user.name,
            email: user.email
          },
          theme: {
            color: '#6B3E26'
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response) {
          toast.error(`Payment failed: ${response.error.description}`);
        });
        rzp.open();
        setLoading(false);
      }

    } catch (error) {
      toast.error('Server error during checkout');
      setLoading(false);
    }
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-[140px] pb-16">
      <div className="container-custom max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="heading-lg text-white mb-4">Checkout</h1>
          <p className="text-gray-400">Complete your order details below</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-8 space-y-8">
              
              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-[#333333]">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                    <input readOnly value={user?.email || ''} type="email" className="w-full h-12 px-4 rounded-lg border border-[#333333] bg-[#111111] text-gray-500 cursor-not-allowed" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                    <input readOnly value={user?.name || ''} type="text" className="w-full h-12 px-4 rounded-lg border border-[#333333] bg-[#111111] text-gray-500 cursor-not-allowed" />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-[#333333]">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Street Address</label>
                    <input required value={address} onChange={e => setAddress(e.target.value)} type="text" placeholder="123 Coffee Lane" className="w-full h-12 px-4 rounded-lg border border-[#333333] focus:outline-none focus:border-white bg-[#111111] text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                    <input required value={city} onChange={e => setCity(e.target.value)} type="text" placeholder="Mumbai" className="w-full h-12 px-4 rounded-lg border border-[#333333] focus:outline-none focus:border-white bg-[#111111] text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">ZIP / Postal Code</label>
                    <input required value={postalCode} onChange={e => setPostalCode(e.target.value)} type="text" placeholder="400001" className="w-full h-12 px-4 rounded-lg border border-[#333333] focus:outline-none focus:border-white bg-[#111111] text-white" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Country</label>
                    <select value={country} onChange={e => setCountry(e.target.value)} required className="w-full h-12 px-4 rounded-lg border border-[#333333] focus:outline-none focus:border-white bg-[#111111] text-white">
                      <option>India</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-[#333333]">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center p-4 border border-[#333333] rounded-lg cursor-pointer bg-[#111111] shadow-sm hover:border-white transition-colors">
                    <input checked={paymentMethod === 'Credit / Debit Card'} onChange={() => setPaymentMethod('Credit / Debit Card')} type="radio" name="payment" className="w-5 h-5 accent-white" />
                    <span className="ml-3 font-medium text-white">Credit / Debit Card</span>
                  </label>
                  <label className="flex items-center p-4 border border-[#333333] rounded-lg cursor-pointer bg-[#111111] shadow-sm hover:border-white transition-colors">
                    <input checked={paymentMethod === 'UPI / Net Banking'} onChange={() => setPaymentMethod('UPI / Net Banking')} type="radio" name="payment" className="w-5 h-5 accent-white" />
                    <span className="ml-3 font-medium text-white">UPI / Net Banking</span>
                  </label>
                  <label className="flex items-center p-4 border border-[#333333] rounded-lg cursor-pointer bg-[#111111] shadow-sm hover:border-white transition-colors">
                    <input checked={paymentMethod === 'Cash on Delivery'} onChange={() => setPaymentMethod('Cash on Delivery')} type="radio" name="payment" className="w-5 h-5 accent-white" />
                    <span className="ml-3 font-medium text-white">Cash on Delivery</span>
                  </label>
                </div>
              </div>

            </form>
          </div>

          {/* Right Column - Validation / Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-8 sticky top-[120px]">
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-[#333333] pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name || item.title} className="w-12 h-12 rounded-md object-cover bg-[#111111]" />
                      <span className="text-sm font-medium text-white line-clamp-1 max-w-[120px]">{(item.name || item.title)} x{item.quantity}</span>
                    </div>
                    <span className="font-semibold text-sm text-gray-300">Rs {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#333333] pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-white">Rs {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="font-medium text-green-400">{shippingPrice === 0 ? 'Free' : `Rs ${shippingPrice}`}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (5%)</span>
                  <span className="font-medium text-white">Rs {taxPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-[#333333] pt-6 mb-8">
                <span className="text-xl font-bold text-white">Total</span>
                <span className="text-2xl font-bold text-white">Rs {totalPrice.toFixed(2)}</span>
              </div>

              <Button 
                type="submit" 
                form="checkout-form"
                disabled={loading}
                variant="primary" 
                className="w-full h-14 text-lg shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </Button>
              
              <Link to="/cart" className="block text-center mt-4 text-sm text-text-muted hover:text-primary transition-colors underline">
                Return to Cart
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
