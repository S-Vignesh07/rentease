const Order = require('../models/Order');
const Product = require('../models/Product');

exports.create = async (req, res) => {
  try {
    const { items, tenureMonths, deliveryDate, address } = req.body;
    if (!items?.length) return res.status(400).json({ message: 'Cart empty' });

    let monthlyTotal = 0, depositTotal = 0;
    const orderItems = [];
    for (const it of items) {
      const p = await Product.findById(it.product);
      if (!p) continue;
      monthlyTotal += p.monthlyRent * it.qty;
      depositTotal += p.securityDeposit * it.qty;
      orderItems.push({
        product: p._id, name: p.name,
        monthlyRent: p.monthlyRent, securityDeposit: p.securityDeposit, qty: it.qty
      });
      p.stock = Math.max(0, p.stock - it.qty);
      await p.save();
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      tenureMonths: tenureMonths || 1,
      monthlyTotal,
      depositTotal,
      deliveryDate: deliveryDate ? new Date(deliveryDate) : new Date(Date.now() + 2 * 86400000),
      address: address || req.user.address,
      status: 'active'
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

exports.requestReturn = async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = 'return-requested';
  await order.save();
  res.json(order);
};

exports.extend = async (req, res) => {
  const { months } = req.body;
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.tenureMonths += months || 1;
  await order.save();
  res.json(order);
};

// Admin
exports.allOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};

exports.updateStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(order);
};