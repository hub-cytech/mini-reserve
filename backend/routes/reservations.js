const express = require('express');
const router = express.Router();

const reservationsController = require('../controllers/reservationsController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.get('/api/reservations', authenticate, reservationsController.getReservations);
router.post('/api/reservations', authenticate, reservationsController.createReservation);
router.put(
    '/api/reservations/:id',
    authenticate,
    requireRole('admin'),
    reservationsController.updateReservation,
);
router.patch(
    '/api/reservations/:id/statut',
    authenticate,
    reservationsController.updateReservationStatus,
);
router.delete(
    '/api/reservations/:id',
    authenticate,
    requireRole('admin'),
    reservationsController.deleteReservation,
);

module.exports = router;
