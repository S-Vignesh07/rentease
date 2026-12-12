require('dotenv').config();
const connectDB = require('../config/db');
const Product = require('../models/Product');
const User = require('../models/User');

(async () => {
  await connectDB();

  await Product.deleteMany({});
  await User.deleteMany({ role: 'admin' });

  const products = [
    { name: 'Single Bed (Wooden)', category: 'Furniture', subCategory: 'Bed', monthlyRent: 699, securityDeposit: 1400, stock: 10, description: 'Sturdy single bed, perfect for students.' },
    { name: '2-Seater Sofa', category: 'Furniture', subCategory: 'Sofa', monthlyRent: 899, securityDeposit: 1800, stock: 6, description: 'Comfortable fabric sofa.' },
    { name: 'Study Table', category: 'Furniture', subCategory: 'Table', monthlyRent: 399, securityDeposit: 800, stock: 15, description: 'Compact study desk with drawer.' },
    { name: 'Double Door Fridge 260L', category: 'Appliance', subCategory: 'Refrigerator', monthlyRent: 1299, securityDeposit: 2600, stock: 8, description: 'Energy-efficient double-door fridge.' },
    { name: 'Washing Machine 6.5kg', category: 'Appliance', subCategory: 'Washing Machine', monthlyRent: 999, securityDeposit: 2000, stock: 7, description: 'Front-load, fully automatic.' },
    { name: 'Smart TV 32"', category: 'Appliance', subCategory: 'TV', monthlyRent: 799, securityDeposit: 1600, stock: 5, description: 'HD LED TV with apps.' }
  ];
  await Product.insertMany(products);

  await User.create({
    name: 'Admin', email: 'admin@rentease.com', password: 'admin123',
    role: 'admin', phone: '9999999999'
  });

  console.log('✅ Seeded products & admin (admin@rentease.com / admin123)');
  process.exit(0);
})();