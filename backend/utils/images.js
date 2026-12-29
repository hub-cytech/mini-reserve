const imagePathPattern = /^\/uploads\/[0-9a-f-]+\.(jpg|png|webp|gif)$/i;

const normalizeImageUrl = (value) => {
    if (value === undefined || value === null || value === '') return null;
    if (typeof value !== 'string' || !imagePathPattern.test(value)) return undefined;
    return value;
};

module.exports = { normalizeImageUrl };
