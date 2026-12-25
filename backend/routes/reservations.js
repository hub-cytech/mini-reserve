const express = require('express');
const router = express.Router();

const reservationsController = require('../controllers/reservationsController');

// Consulter les réservations
router.get('/api/reservations', reservationsController.getReservations);

// Ajouter une réservation
router.post('/api/reservations', reservationsController.createReservation);

// Modifier une réservation
router.put('/api/reservations/:id', reservationsController.updateReservation);

// Modifier uniquement le statut
router.patch('/api/reservations/:id/statut', reservationsController.updateReservationStatus);

// Supprimer une réservation
router.delete('/api/reservations/:id', reservationsController.deleteReservation);

module.exports = router;
