const Wishlist = require('../models/Wishlist');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user._id })
      .populate('products', '_id name price images category description stock sizes colors');
    res.json(wishlist || { userId: req.user._id, products: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add product to wishlist
// @route   POST /api/wishlist/:productId
// @access  Private
const addToWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (wishlist) {
      if (!wishlist.products.includes(req.params.productId)) {
        wishlist.products.push(req.params.productId);
        await wishlist.save();
      }
    } else {
      wishlist = await Wishlist.create({
        userId: req.user._id,
        products: [req.params.productId],
      });
    }

    const populated = await Wishlist.findById(wishlist._id)
      .populate('products', '_id name price images category description stock sizes colors');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove product from wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
const removeFromWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (wishlist) {
      wishlist.products = wishlist.products.filter(
        (p) => p.toString() !== req.params.productId
      );
      await wishlist.save();
      const populated = await Wishlist.findById(wishlist._id)
        .populate('products', '_id name price images category description stock sizes colors');
      res.json(populated);
    } else {
      res.status(404).json({ message: 'Wishlist not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
