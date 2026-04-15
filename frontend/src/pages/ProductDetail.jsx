import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams, useNavigate } from 'react-router-dom';
import QuantitySelector from '../components/QuantitySelector';
import Button from '../components/Button';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const RELATED_PRODUCTS = [
  { id: 10, name: 'Espresso', rating: 5, price: 299, image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=300&q=80' },
  { id: 11, name: 'Mocha', rating: 5, price: 349, image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=300&q=80' },
  { id: 12, name: 'Latte', rating: 5, price: 299, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80' },
  { id: 13, name: 'Cappuccino', rating: 5, price: 399, image: 'https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=300&q=80' },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const queryClient = useQueryClient();
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  const { data: product, isLoading: loading } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      if (!res.ok) {
        toast.error('Product not found');
        navigate('/products');
        throw new Error('Not found');
      }
      const data = await res.json();
      return { ...data, id: data._id };
    },
    staleTime: 1000 * 60 * 5
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleStockUpdate = (e) => {
      if (e.detail.productId === id) {
         queryClient.setQueryData(['product', id], old => old ? { ...old, stock: e.detail.stock } : old);
      }
    };
    
    window.addEventListener('globalStockUpdate', handleStockUpdate);
    return () => window.removeEventListener('globalStockUpdate', handleStockUpdate);
  }, [id, queryClient]);

  const handleAddToCart = () => {
    if (qty > product.stock) {
      toast.error(`Sorry, only ${product.stock} items left in stock!`);
      return;
    }
    addToCart(product, qty);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to write a review');
      return navigate('/auth');
    }

    setReviewLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}/reviews`, {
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
        setComment('');
        setRating(5);
        queryClient.invalidateQueries({ queryKey: ['product', id] }); // Refresh reviews
      } else {
        toast.error(data.message || 'Failed to submit review');
      }
    } catch (error) {
      toast.error('Error submitting review');
    }
    setReviewLoading(false);
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen bg-bg-main flex justify-center items-center">
        <div className="w-16 h-16 border-4 border-[#8B5A33] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Split name if it has multiple words for styling
  const words = product.name?.split(' ') || [];
  const titleFirst = words[0] || '';
  const titleRest = words.slice(1).join(' ');

  return (
    <motion.div 
       initial={{ opacity: 0, y: 50, filter: 'blur(5px)' }}
       animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
       exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
       transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
       className="min-h-screen bg-bg-main pt-[140px] pb-16 bg-coffee-radial"
    >
      <div className="container-custom max-w-5xl">
        {/* Top Section - Product Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="w-full h-[540px] border-4 border-primary-dark/10 rounded-2xl overflow-hidden shadow-2xl bg-white/20 p-4">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary font-serif mb-2">{titleFirst}</h1>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary font-serif mb-6">{titleRest}</h2>
            
            <div className="flex items-center gap-4 mb-4">
              <RatingStars rating={product.rating} />
              <span className="text-text-secondary font-medium tracking-wide">({product.numReviews} Reviews)</span>
            </div>
            
            <p className="text-4xl font-bold text-primary-dark mb-6">Rs {product.price}</p>
            
            <div className="flex gap-3 mb-6">
               <span className="px-4 py-1.5 bg-bg-light border border-primary/20 rounded-full font-bold text-sm text-text-secondary">{product.category}</span>
            </div>

            <div className="w-full h-px bg-primary-light/40 mb-6"></div>
            
            <p className="text-text-secondary text-lg leading-relaxed mb-10">
              {product.description}
            </p>
            
            {product.stock > 0 && product.stock <= 3 && (
              <div className="mb-6 flex items-center gap-2 text-red-500 font-bold animate-pulse text-sm uppercase tracking-wider bg-red-50 w-max px-3 py-1.5 rounded-lg border border-red-100">
                <span className="w-2 h-2 rounded-full bg-red-500"></span> Only {product.stock} items left in stock!
              </div>
            )}
            
            {product.stock === 0 ? (
               <div className="w-full md:w-max p-4 bg-red-50 border-2 border-red-200 rounded-xl mt-4 text-red-600 font-bold text-center text-lg shadow-sm">
                 Currently Out of Stock
               </div>
            ) : (
              <div className="flex items-center gap-4 flex-wrap mt-2">
                <QuantitySelector initial={1} onChange={setQty} />
                <Button onClick={handleAddToCart} variant="primary" className="h-[52px] px-10 text-lg shadow-xl !bg-[#6B3E26] hover:!bg-[#4A2C1D] border-2 border-[#4A2C1D]">
                  Add to Cart
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section - Related Products */}
        <div className="text-center mt-6 mb-10">
          <h3 className="text-4xl text-primary-dark mb-4 drop-shadow-sm font-serif font-bold">Related Products</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {RELATED_PRODUCTS.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Reviews Section */}
        <div className="w-full bg-[#1F1F1F] rounded-3xl shadow-sm border border-[#333333] p-8 md:p-12 mb-20">
          <h3 className="text-3xl font-bold font-serif text-white mb-10 border-b border-[#333333] pb-4">Customer Reviews</h3>
          
          <div className="grid grid-cols-1">
            {/* Right Col - List Reviews */}
            <div className="max-w-3xl mx-auto w-full">
              <h4 className="text-2xl font-bold text-white mb-6">All Reviews ({product.reviews.length})</h4>
              {product.reviews.length === 0 ? (
                <div className="bg-[#111111] rounded-xl p-8 text-center border border-[#333333]">
                  <p className="text-gray-400 italic">There are no reviews for this coffee yet. Purchase it to be the first!</p>
                </div>
              ) : (
                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4">
                  {product.reviews.map((rev) => (
                    <div key={rev._id} className="bg-[#111111] rounded-xl p-5 border border-[#2A2A2A]">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-white tracking-wide">{rev.name}</span>
                        <RatingStars rating={rev.rating} />
                      </div>
                      <p className="text-xs text-gray-500 mb-3">{new Date(rev.createdAt).toLocaleDateString()}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
