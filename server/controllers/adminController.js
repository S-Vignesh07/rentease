const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Ticket = require('../models/Ticket');

exports.stats = async (req, res) => {
  const [orders, products, users, tickets] = await Promise.all([
    Order.find(), Product.find(), User.countDocuments(), Ticket.countDocuments()
  ]);
  const activeRentals = orders.filter(o => o.status === 'active').length;
  const mrr = orders.filter(o => o.status === 'active')
    .reduce((s, o) => s + (o.monthlyTotal || 0), 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);
  const utilization = products.length
    ? Math.round((orders.filter(o => o.status === 'active').length / (products.length + totalStock)) * 100)
    : 0;
  res.json({ activeRentals, mrr, users, products: products.length, tickets, utilization });
};