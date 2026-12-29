const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { asyncHandler, httpError } = require('../utils/http');

const uploadsDirectory = path.join(__dirname, '..', 'uploads');
const extensions = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
};

const uploadImage = asyncHandler(async (req, res) => {
    const contentType = (req.headers['content-type'] || '').split(';')[0];
    const extension = extensions[contentType];

    if (!extension) {
        throw httpError(400, 'Formats acceptés : JPG, PNG, WebP ou GIF');
    }

    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        throw httpError(400, 'Aucun fichier image reçu');
    }

    if (req.body.length > 5 * 1024 * 1024) {
        throw httpError(400, 'L’image ne doit pas dépasser 5 Mo');
    }

    await fs.promises.mkdir(uploadsDirectory, { recursive: true });
    const filename = `${crypto.randomUUID()}${extension}`;
    await fs.promises.writeFile(path.join(uploadsDirectory, filename), req.body);

    res.status(201).json({ url: `/uploads/${filename}` });
});

module.exports = { uploadImage };
