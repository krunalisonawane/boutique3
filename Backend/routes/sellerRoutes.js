const express = require('express');
const { getSellerDashboard } = require('../controllers/sellerController');
const { protect, seller } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/dashboard', protect, seller, getSellerDashboard);

module.exports = router;
