const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Furniture', 'Appliance'], required: true },
  subCategory: String,
  description: String,
  image: { type: String, default: 'https://via.placeholder.com/300x200?text=RentEase' },
  monthlyRent: { type: Number, required: true },
  securityDeposit: { type: Number, required: true },
  tenureOptions: { type: [Number], default: [1, 3, 6, 12] },
  stock: { type: Number, default: 5 },
  condition: { type: String, enum: ['New', 'Good', 'Fair'], default: 'Good' }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);