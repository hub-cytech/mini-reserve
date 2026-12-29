const express = require('express');
const router = express.Router();

const clientsController = require('../controllers/clientsController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use('/api/clients', authenticate, requireRole('admin'));

router.get('/api/clients', clientsController.getClients);
router.put('/api/clients/:id', clientsController.updateClient);
router.delete('/api/clients/:id', clientsController.deleteClient);

module.exports = router;
