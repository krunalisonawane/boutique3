const Order = require('../models/Order');
const Product = require('../models/Product');

const getSellerDashboard = async (req, res) => {
  try {
    const [products, orders] = await Promise.all([
      Product.find({ seller: req.user._id }).sort({ createdAt: -1 }),
      Order.find({ 'products.sellerId': req.user._id })
        .populate('userId', 'name email')
        .sort({ createdAt: -1 }),
    ]);

    const sellerOrders = orders
      .map((order) => {
        const items = order.products.filter(
          (item) => item.sellerId.toString() === req.user._id.toString()
        );

        if (!items.length) {
          return null;
        }

        return {
          _id: order._id,
          customer: order.userId,
          createdAt: order.createdAt,
          orderStatus: order.orderStatus,
          paymentStatus: order.paymentStatus,
          sellerTotal: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
          itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
          products: items,
        };
      })
      .filter(Boolean);

    const totalEarnings = sellerOrders.reduce((sum, order) => sum + order.sellerTotal, 0);
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

    res.json({
      stats: {
        totalProducts: products.length,
        ordersReceived: sellerOrders.length,
        totalEarnings,
        totalStock,
      },
      recentProducts: products.slice(0, 5),
      recentOrders: sellerOrders.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSellerDashboard };
