const Ticket = require('../models/Ticket');

exports.create = async (req, res) => {
  try {
    const ticket = await Ticket.create({ ...req.body, user: req.user._id });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.myTickets = async (req, res) => {
  const tickets = await Ticket.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(tickets);
};

// Admin
exports.allTickets = async (req, res) => {
  const tickets = await Ticket.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(tickets);
};

exports.updateStatus = async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(ticket);
};