const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
  const { products, shippingAddress, totalAmount } = req.body;

  if (products && products.length === 0) {
    res.status(400).json({ message: 'No order items' });
    return;
  } else {
    try {
      const productIds = products.map((item) => item.productId);
      const catalogProducts = await Product.find({ _id: { $in: productIds } });
      const productMap = new Map(catalogProducts.map((product) => [product._id.toString(), product]));

      const normalizedProducts = products.map((item) => {
        const product = productMap.get(item.productId);

        if (!product) {
          throw new Error(`Product not found: ${item.productId}`);
        }

        return {
          productId: product._id,
          sellerId: product.seller,
          productName: product.name,
          productImage: product.images?.[0] || '',
          unitPrice: product.price,
          quantity: item.quantity,
        };
      });

      const order = new Order({
        userId: req.user._id,
        products: normalizedProducts,
        shippingAddress,
        totalAmount,
      });

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/user
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.productId', 'name price images seller')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'products.sellerId': req.user._id })
      .populate('userId', 'name email')
      .populate('products.productId', 'name images')
      .sort({ createdAt: -1 });

    const sellerOrders = orders
      .map((order) => {
        const sellerProducts = order.products.filter(
          (item) => item.sellerId.toString() === req.user._id.toString()
        );

        if (!sellerProducts.length) {
          return null;
        }

        const sellerTotal = sellerProducts.reduce(
          (sum, item) => sum + item.unitPrice * item.quantity,
          0
        );

        return {
          _id: order._id,
          customer: order.userId,
          shippingAddress: order.shippingAddress,
          paymentStatus: order.paymentStatus,
          orderStatus: order.orderStatus,
          createdAt: order.createdAt,
          updatedAt: order.updatedAt,
          sellerTotal,
          products: sellerProducts,
        };
      })
      .filter(Boolean);

    res.json(sellerOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'id name email')
      .populate('products.productId', 'name price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.orderStatus = req.body.status || order.orderStatus;
      order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  addOrderItems,
  getMyOrders,
  getSellerOrders,
  getOrders,
  updateOrderStatus,
};
