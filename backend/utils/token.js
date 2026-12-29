const crypto = require('crypto');

// Sans AUTH_SECRET, une clé temporaire évite de coder un secret dans le dépôt.
const secret = process.env.AUTH_SECRET || crypto.randomBytes(32).toString('hex');
const duration = 7 * 24 * 60 * 60 * 1000;

const createToken = (userId) => {
    const payload = Buffer.from(
        JSON.stringify({ sub: userId, exp: Date.now() + duration }),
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

        if (!data.sub || data.exp < Date.now()) {
            return null;
        }

        return Number(data.sub);
    } catch {
        return null;
    }
};

module.exports = { createToken, verifyToken };
