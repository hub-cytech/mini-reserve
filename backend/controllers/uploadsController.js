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

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const isValidImage = (contentType, buffer) => {
    if (contentType === 'image/jpeg') {
        return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    }

    if (contentType === 'image/png') {
        return buffer.length >= 8 && buffer.subarray(0, 8).equals(pngSignature);
    }

    if (contentType === 'image/webp') {
        return buffer.length >= 12 && buffer.subarray(0, 4).toString() === 'RIFF' && buffer.subarray(8, 12).toString() === 'WEBP';
    }

    if (contentType === 'image/gif') {
        const signature = buffer.subarray(0, 6).toString();
        return signature === 'GIF87a' || signature === 'GIF89a';
    }

    return false;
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

    if (!isValidImage(contentType, req.body)) {
        throw httpError(400, 'Le contenu ne correspond pas à une image valide');
    }

    await fs.promises.mkdir(uploadsDirectory, { recursive: true });
    const filename = `${crypto.randomUUID()}${extension}`;
    await fs.promises.writeFile(path.join(uploadsDirectory, filename), req.body);

    res.status(201).json({ url: `/uploads/${filename}` });
});

module.exports = { uploadImage };
