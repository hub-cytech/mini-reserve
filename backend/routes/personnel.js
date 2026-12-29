const express = require('express');
const router = express.Router();

const personnelController = require('../controllers/personnelController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use('/api/personnel', authenticate, requireRole('admin'));

router.get('/api/personnel', personnelController.getPersonnel);
router.post('/api/personnel', personnelController.createPersonnel);
router.put('/api/personnel/:id', personnelController.updatePersonnel);
router.delete('/api/personnel/:id', personnelController.deletePersonnel);

module.exports = router;
