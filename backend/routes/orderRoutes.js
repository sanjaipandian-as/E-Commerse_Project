const express = require('express');
const auth = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');
const orderController = require('../controllers/orderController');

const router = express.Router();

// user creates order
router.post('/', auth, requireRole('user','seller','admin'), orderController.createOrder);
router.get('/my', auth, requireRole('user','seller','admin'), orderController.getOrdersForUser);

// admin
router.get('/', auth, requireRole('admin'), orderController.getAllOrders);

module.exports = router;
