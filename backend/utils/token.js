const crypto = require('crypto');

if (!process.env.AUTH_SECRET && process.env.NODE_ENV === 'production') {
    throw new Error('AUTH_SECRET doit être configuré en production');
}

const secret = process.env.AUTH_SECRET || crypto.randomBytes(32).toString('hex');
const duration = 7 * 24 * 60 * 60 * 1000;

const createToken = (userId, tokenVersion = 0) => {
    if (!Number.isInteger(userId) || userId <= 0 || !Number.isInteger(tokenVersion) || tokenVersion < 0) {
        throw new Error('Identifiant de session invalide');
    }

    const payload = Buffer.from(
        JSON.stringify({ sub: userId, ver: tokenVersion, exp: Date.now() + duration }),
    ).toString('base64url');
    const signature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('base64url');

    return `${payload}.${signature}`;
};

const verifyToken = (token) => {
    try {
        const [payload, signature] = token.split('.');

        if (!payload || !signature) {
            return null;
        }

        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(payload)
            .digest('base64url');
        const expectedBuffer = Buffer.from(expectedSignature);
        const receivedBuffer = Buffer.from(signature);

        if (
            expectedBuffer.length !== receivedBuffer.length ||
            !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
        ) {
            return null;
        }

        const data = JSON.parse(
            Buffer.from(payload, 'base64url').toString('utf8'),
        );

        if (
            !Number.isInteger(data.sub) || data.sub <= 0 ||
            !Number.isInteger(data.ver) || data.ver < 0 ||
            !Number.isFinite(data.exp) || data.exp < Date.now()
        ) {
            return null;
        }

        return { userId: data.sub, tokenVersion: data.ver };
    } catch {
        return null;
    }
};

module.exports = { createToken, verifyToken, duration };
