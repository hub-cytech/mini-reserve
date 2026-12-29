const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

const hashPassword = async (password) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const derivedKey = await scrypt(password, salt, 64);

    return `${salt}:${derivedKey.toString('hex')}`;
};

const verifyPassword = async (password, storedPassword) => {
    const [salt, storedKey] = storedPassword.split(':');

    if (!salt || !storedKey) {
        return false;
    }

    const derivedKey = await scrypt(password, salt, 64);
    const storedKeyBuffer = Buffer.from(storedKey, 'hex');

    return (
        storedKeyBuffer.length === derivedKey.length &&
        crypto.timingSafeEqual(storedKeyBuffer, derivedKey)
    );
};

module.exports = { hashPassword, verifyPassword };
