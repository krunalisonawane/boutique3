const express = require('express');
const {
  addOrderItems,
  getMyOrders,
  getSellerOrders,
  getOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, admin, seller } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .post(protect, addOrderItems)
  .get(protect, admin, getOrders);

router.get('/user', protect, getMyOrders);
router.get('/seller', protect, seller, getSellerOrders);
router.route('/:id').put(protect, admin, updateOrderStatus);

module.exports = router;
