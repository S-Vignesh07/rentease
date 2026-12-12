const Product = require('../models/Product');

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
    let imageUrl = 'https://via.placeholder.com/300x200?text=RentEase';

    // If multer successfully processed the file, req.file will exist
    if (req.file) {
      imageUrl = req.file.path; 
      console.log("Uploaded to Cloudinary:", imageUrl); 
    } else {
      console.log("No file received by backend.");
    }

    const productData = {
      name: req.body.name,
      category: req.body.category,
      monthlyRent: Number(req.body.monthlyRent),
      securityDeposit: Number(req.body.securityDeposit),
      stock: Number(req.body.stock) || 1,
      description: req.body.description,
      image: imageUrl
    };

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({ message: err.message });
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