const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const auth = require('../controllers/authController');
const prod = require('../controllers/productController');
const order = require('../controllers/orderController');
const ticket = require('../controllers/ticketController');
const admin = require('../controllers/adminController');
const upload = require('../middleware/upload'); // Import multer directly

// Auth
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);
router.get('/auth/me', protect, auth.me);

// Products
router.get('/products', prod.list);
router.get('/products/:id', prod.getOne);

// Use multer directly here!
router.post('/products', protect, adminOnly, upload.single('image'), prod.create);
router.put('/products/:id', protect, adminOnly, prod.update);
router.delete('/products/:id', protect, adminOnly, prod.remove);

// Orders
router.post('/orders', protect, order.create);
router.get('/orders/my', protect, order.myOrders);
router.post('/orders/:id/return', protect, order.requestReturn);
router.post('/orders/:id/extend', protect, order.extend);

// Tickets
router.post('/tickets', protect, ticket.create);
router.get('/tickets/my', protect, ticket.myTickets);

// Admin
router.get('/admin/stats', protect, adminOnly, admin.stats);
router.get('/admin/orders', protect, adminOnly, order.allOrders);
router.put('/admin/orders/:id', protect, adminOnly, order.updateStatus);
router.get('/admin/tickets', protect, adminOnly, ticket.allTickets);
router.put('/admin/tickets/:id', protect, adminOnly, ticket.updateStatus);

module.exports = router;