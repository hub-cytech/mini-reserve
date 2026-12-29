const express = require('express');
const router = express.Router();

const restaurantController = require('../controllers/restaurantController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.get('/api/restaurant', restaurantController.getRestaurantItems);
router.post(
    '/api/restaurant',
    authenticate,
    requireRole('admin'),
    restaurantController.createRestaurantItem,
);
router.put(
    '/api/restaurant/:id',
    authenticate,
    requireRole('admin'),
    restaurantController.updateRestaurantItem,
);
router.delete(
    '/api/restaurant/:id',
    authenticate,
    requireRole('admin'),
    restaurantController.deleteRestaurantItem,
);

module.exports = router;
