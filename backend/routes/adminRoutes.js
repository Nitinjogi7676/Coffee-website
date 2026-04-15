const express = require('express');
const router = express.Router();
const { 
  createProduct, updateProduct, deleteProduct, 
  getOrders, getOrderById, updateOrderStatus,
  getUsers, updateUserRole
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Product routes
router.post('/products', protect, admin, createProduct);
router.put('/products/:id', protect, admin, updateProduct);
router.delete('/products/:id', protect, admin, deleteProduct);

// Order routes
router.get('/orders', protect, admin, getOrders);
router.get('/orders/:id', protect, admin, getOrderById);
router.put('/orders/:id/status', protect, admin, updateOrderStatus);

// User routes
router.get('/users', protect, admin, getUsers);
router.put('/users/:id/role', protect, admin, updateUserRole);

module.exports = router;
