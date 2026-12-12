const Product = require('../models/Product');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

// Use memory storage to parse text fields reliably, then save manually
const upload = multer({ storage: multer.memoryStorage() });

exports.list = async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (search) filter.name = { $regex: search, $options: 'i' };
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
};

exports.getOne = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
};

exports.create = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image file.' });
    }

    // 1. Save the image manually to the uploads folder
    const filename = Date.now() + path.extname(req.file.originalname);
    const filepath = path.join(__dirname, '../uploads', filename);
    
    // Ensure the uploads folder exists
    if (!fs.existsSync(path.join(__dirname, '../uploads'))) {
      fs.mkdirSync(path.join(__dirname, '../uploads'));
    }
    fs.writeFileSync(filepath, req.file.buffer);

    // 2. Create the product data
    const productData = {
      name: req.body.name,
      category: req.body.category,
      monthlyRent: Number(req.body.monthlyRent),
      securityDeposit: Number(req.body.securityDeposit),
      stock: Number(req.body.stock) || 1,
      description: req.body.description,
      image: `http://localhost:5000/uploads/${filename}`
    };

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    console.error("Backend Error:", err); // Logs to terminal
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
};

exports.remove = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

// Export the upload middleware from here so we can use it in routes
exports.uploadMiddleware = upload.single('image');