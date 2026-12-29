const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');
const rateLimit = require('../middlewares/rateLimit');

const registerRateLimit = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 5,
    keyPrefix: 'register',
});
const loginRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    keyPrefix: 'login',
});

router.post('/api/auth/register', registerRateLimit, authController.register);
router.post('/api/auth/login', loginRateLimit, authController.login);
router.post('/api/auth/logout', authController.logout);
router.get('/api/auth/me', authenticate, authController.me);
router.put('/api/auth/profile', authenticate, authController.updateProfile);

module.exports = router;
