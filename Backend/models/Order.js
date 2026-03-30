const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      productName: { type: String, required: true },
      productImage: { type: String, default: '' },
      unitPrice: { type: Number, required: true },
      quantity: { type: Number, required: true },
    }
  ],
  totalAmount: { type: Number, required: true },
  shippingAddress: { type: String, required: true },
  paymentStatus: { type: String, required: true, default: 'Pending' },
  orderStatus: { type: String, required: true, default: 'Processing' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
