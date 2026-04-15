import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuantitySelector from '../components/QuantitySelector';
import Button from '../components/Button';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tax = cartTotal * 0.05; // 5% tax
  const finalTotal = cartTotal + tax;

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-[140px] pb-12">
      <div className="container-custom">
        <h1 className="heading-lg text-white mb-8">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333]">
            <h2 className="text-2xl text-gray-400 mb-4">Your cart is empty</h2>
            <Link to="/products">
              <Button variant="primary">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            
            {/* Cart Items List */}
            <div className="w-full space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] gap-4">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#111111] rounded-xl overflow-hidden shrink-0 border border-[#2A2A2A]">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 line-clamp-1">{item.name}</h3>
                      <p className="price-text text-gray-400 mb-4">Rs {item.price}</p>
                      <QuantitySelector initial={item.quantity} onChange={(qty) => updateQuantity(item.id, qty)} />
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center justify-between w-full sm:w-auto h-full sm:h-32 py-2">
                    <p className="text-lg font-bold text-white">Rs {item.price * item.quantity}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500 transition-colors p-2 bg-[#111111] border border-[#2A2A2A] rounded-full sm:border-0 sm:bg-transparent">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full">
              <div className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-white mb-6 border-b border-[#333333] pb-4">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span className="font-medium text-white">Rs {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax (5%)</span>
                    <span className="font-medium text-white">Rs {tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-[#333333] pt-6 mb-8">
                  <span className="text-xl font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-white">Rs {finalTotal.toFixed(2)}</span>
                </div>

                <Link to="/checkout" className="block">
                  <Button variant="primary" className="w-full h-14 text-lg shadow-lg">Proceed to Checkout</Button>
                </Link>
                
                <p className="text-xs text-center text-gray-500 mt-4">
                  Secure checkout with standard encryption. Free shipping on orders over Rs 999.
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
