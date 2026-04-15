const Order = require('../models/Order');
const Product = require('../models/Product');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_SXkzntLpJPAGhP',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '7ILJQ6BskKyD95Ye3lXRUDDJ'
});

// @desc    Create Razorpay Order id
// @route   POST /api/orders/razorpay
const createRazorpayOrder = async (req, res) => {
  const { amount } = req.body;
  try {
    const options = {
      amount: Math.round(amount * 100), // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new order
// @route   POST /api/orders
const addOrderItems = async (req, res) => {
  const { 
    products, userDetails, paymentMethod, totalAmount,
    razorpayPaymentId, razorpayOrderId, razorpaySignature 
  } = req.body;

  if (products && products.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  try {
    let paymentStatus = 'Pending';

    // Verify payment if not COD
    if (paymentMethod !== 'Cash on Delivery') {
      const secret = process.env.RAZORPAY_KEY_SECRET || '7ILJQ6BskKyD95Ye3lXRUDDJ';
      const expectedSignature = crypto.createHmac('sha256', secret)
                                      .update(razorpayOrderId + "|" + razorpayPaymentId)
                                      .digest('hex');

      if (expectedSignature === razorpaySignature) {
        paymentStatus = 'Paid';
      } else {
        console.error('Payment Signature Failed');
        return res.status(400).json({ message: 'Payment verification failed. Order not placed.' });
      }
    }

    // 1. PREPARE AND CREATE ORDER FIRST
    const order = new Order({
      user: req.user._id,
      userDetails: {
        name: userDetails?.name || req.user.name,
        email: userDetails?.email || req.user.email,
        address: userDetails?.address || ''
      },
      products,
      totalAmount,
      paymentMethod,
      paymentStatus,
      orderStatus: 'Pending'
    });

    let createdOrder;
    try {
      createdOrder = await order.save();
      console.log('Order created successfully:', createdOrder._id);
    } catch (saveError) {
      console.error('Order creation failed:', saveError);
      return res.status(500).json({ message: 'Database failed to save the order' });
    }

    // 2. REDUCE STOCK ATOMICALLY
    for (let i = 0; i < products.length; i++) {
        const item = products[i];
        const productId = item.productId || item.id || item._id || item.product;
        
        try {
            const updatedProduct = await Product.findOneAndUpdate(
                { _id: productId, stock: { $gte: item.quantity } },
                { $inc: { stock: -item.quantity } },
                { new: true }
            );

            if (!updatedProduct) {
                console.warn(`Atomic stock reduction failed for product ${productId}. It may be out of stock.`);
            } else {
                console.log(`Decremented stock for product ${productId}.`);
                const io = req.app.get('socketio');
                if (io) {
                    io.emit('stockUpdated', { productId, stock: updatedProduct.stock });
                }
            }
        } catch (stockErr) {
            console.error('Stock decrement error:', stockErr);
        }
    }

    res.status(201).json(createdOrder);

  } catch (error) {
    console.error('Checkout internal error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to view this order' });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders (Order History)
// @route   GET /api/orders/user
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
const updateOrderToPaid = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.paymentStatus = 'Paid';

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRazorpayOrder, addOrderItems, getOrderById, getMyOrders, updateOrderToPaid };
