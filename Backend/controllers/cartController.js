const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate('products.productId');
    res.json(cart || { userId: req.user._id, products: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addItemToCart = async (req, res) => {
  const { productId, quantity, size = '', color = '' } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      // Find if the exact same product with the same size and color already exists in cart
      const productIndex = cart.products.findIndex(
        p => p.productId.toString() === productId && p.size === size && p.color === color
      );

      if (productIndex > -1) {
        cart.products[productIndex].quantity += quantity || 1;
      } else {
        cart.products.push({ productId, quantity: quantity || 1, size, color });
      }
      await cart.save();
    } else {
      cart = await Cart.create({
        userId: req.user._id,
        products: [{ productId, quantity: quantity || 1, size, color }],
      });
    }

    const populatedCart = await Cart.findById(cart._id).populate('products.productId');
    res.status(201).json(populatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:cartItemId
// @access  Private
const removeItemFromCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      cart.products = cart.products.filter(p => p._id.toString() !== req.params.cartItemId);
      await cart.save();
      const populatedCart = await Cart.findById(cart._id).populate('products.productId');
      res.json(populatedCart);
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update cart quantity
// @route   PUT /api/cart/:cartItemId
// @access  Private
const updateCartQuantity = async (req, res) => {
  const { quantity } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      const productIndex = cart.products.findIndex(p => p._id.toString() === req.params.cartItemId);

      if (productIndex > -1) {
        cart.products[productIndex].quantity = quantity;
        await cart.save();
        const populatedCart = await Cart.findById(cart._id).populate('products.productId');
        res.json(populatedCart);
      } else {
        res.status(404).json({ message: 'Product not in cart' });
      }
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCart,
  addItemToCart,
  removeItemFromCart,
  updateCartQuantity,
};
