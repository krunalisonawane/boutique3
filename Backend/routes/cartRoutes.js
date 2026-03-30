const express = require('express');
const {
  getCart,
  addItemToCart,
  removeItemFromCart,
  updateCartQuantity,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect); // All cart routes require auth

router.route('/')
  .get(getCart)
  .post(addItemToCart);

router.route('/:cartItemId')
  .delete(removeItemFromCart)
  .put(updateCartQuantity);

module.exports = router;
