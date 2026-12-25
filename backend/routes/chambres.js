const express = require('express');
const router = express.Router();

const chambresController = require('../controllers/chambresController');

// Consulter les chambres
router.get('/api/chambres', chambresController.getChambres);

// Ajouter une chambre
router.post('/api/chambres', chambresController.createChambre);

// Modifier une chambre
router.put('/api/chambres/:id', chambresController.updateChambre);

// Supprimer une chambre
router.delete('/api/chambres/:id', chambresController.deleteChambre);

module.exports = router;
