const express = require('express');
const router = express.Router();

const paymentsController = require('../controllers/paymentsController');
const { authenticate } = require('../middlewares/auth');

router.get('/api/payments', authenticate, paymentsController.getPayments);
router.post('/api/payments/simulate', authenticate, paymentsController.simulatePayment);

module.exports = router;
