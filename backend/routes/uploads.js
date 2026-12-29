const express = require('express');
const router = express.Router();

const { uploadImage } = require('../controllers/uploadsController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.post(
    '/api/uploads',
    authenticate,
    requireRole('admin'),
    express.raw({
        type: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
        limit: '5mb',
    }),
    uploadImage,
);

module.exports = router;
