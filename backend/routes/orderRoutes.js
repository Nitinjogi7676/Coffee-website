const express = require('express');
const router = express.Router();
const { createRazorpayOrder, addOrderItems, getOrderById, getMyOrders, updateOrderToPaid } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addOrderItems);
router.post('/razorpay', protect, createRazorpayOrder);
router.get('/user', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/pay', protect, updateOrderToPaid);

module.exports = router;
