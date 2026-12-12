const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    monthlyRent: Number,
    securityDeposit: Number,
    qty: { type: Number, default: 1 }
  }],
  tenureMonths: { type: Number, default: 1 },
  monthlyTotal: Number,
  depositTotal: Number,
  deliveryDate: Date,
  address: String,
  status: {
    type: String,
    enum: ['pending', 'active', 'return-requested', 'returned', 'cancelled'],
    default: 'active'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);