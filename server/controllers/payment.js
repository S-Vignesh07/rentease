// routes/payment.js
const Razorpay = require('razorpay');
const router = require('express').Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

router.post('/create-order', async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;
  const options = {
    amount: amount * 100, // Convert to paise
    currency,
    receipt
  };
  const order = await razorpay.orders.create(options);
  res.json(order);
});

module.exports = router;