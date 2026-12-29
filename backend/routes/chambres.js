const express = require('express');
const router = express.Router();

const chambresController = require('../controllers/chambresController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.get('/api/chambres', chambresController.getChambres);
router.post(
    '/api/chambres',
    authenticate,
    requireRole('admin'),
    chambresController.createChambre,
);
router.put(
    '/api/chambres/:id',
    authenticate,
    requireRole('admin'),
    chambresController.updateChambre,
);
router.delete(
    '/api/chambres/:id',
    authenticate,
    requireRole('admin'),
    chambresController.deleteChambre,
);

module.exports = router;
