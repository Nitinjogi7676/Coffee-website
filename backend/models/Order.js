const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  userDetails: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String }
  },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Product' },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      image: { type: String }
    }
  ],
  totalAmount: { type: Number, required: true, default: 0.0 },
  orderStatus: { 
    type: String, 
    required: true, 
    enum: ['Pending', 'Packed', 'Shipped', 'Delivered'],
    default: 'Pending'
  },
  paymentStatus: { 
    type: String, 
    required: true, 
    enum: ['Pending', 'Paid'],
    default: 'Pending'
  },
  paymentMethod: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
