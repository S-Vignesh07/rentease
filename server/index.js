require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// 1. API Routes
app.use('/api', require('./routes/index'));

// 2. Serve Admin App (Static files)
app.use('/admin', express.static(path.join(__dirname, '../admin/dist')));

// 3. Serve Customer App (Static files)
app.use(express.static(path.join(__dirname, '../client/dist')));

// 4. Catch-all for Admin App
app.get('/admin/*', (req, res) => {
  res.sendFile(path.join(__dirname, '../admin/dist/index.html'));
});

// 5. Catch-all for Customer App
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/admin')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Start Server
const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  // --- AUTO SEED PRODUCTION DATABASE ---
  try {
    const User = require('./models/User');
    const Product = require('./models/Product');
    
    // Delete the admin user if they exist (to fix broken passwords/old data)
    await User.deleteMany({ email: 'admin@rentease.com' });

    // Create a fresh admin
    console.log('Creating fresh admin user...');
    await User.create({
      name: 'Admin', 
      email: 'admin@rentease.com', 
      password: 'admin123',
      role: 'admin', 
      phone: '9999999999'
    });

    // Check if products exist, if not, seed them
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding products...');
      await Product.insertMany([
        { name: 'Single Bed (Wooden)', category: 'Furniture', subCategory: 'Bed', monthlyRent: 699, securityDeposit: 1400, stock: 10, description: 'Sturdy single bed, perfect for students.' },
        { name: '2-Seater Sofa', category: 'Furniture', subCategory: 'Sofa', monthlyRent: 899, securityDeposit: 1800, stock: 6, description: 'Comfortable fabric sofa.' },
        { name: 'Study Table', category: 'Furniture', subCategory: 'Table', monthlyRent: 399, securityDeposit: 800, stock: 15, description: 'Compact study desk with drawer.' },
        { name: 'Double Door Fridge 260L', category: 'Appliance', subCategory: 'Refrigerator', monthlyRent: 1299, securityDeposit: 2600, stock: 8, description: 'Energy-efficient double-door fridge.' },
        { name: 'Washing Machine 6.5kg', category: 'Appliance', subCategory: 'Washing Machine', monthlyRent: 999, securityDeposit: 2000, stock: 7, description: 'Front-load, fully automatic.' },
        { name: 'Smart TV 32"', category: 'Appliance', subCategory: 'TV', monthlyRent: 799, securityDeposit: 1600, stock: 5, description: 'HD LED TV with apps.' }
      ]);
    }
    console.log('✅ Admin user refreshed and products checked!');
  } catch (error) {
    console.error('Seed error:', error);
  }
  // -------------------------------------

  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
});