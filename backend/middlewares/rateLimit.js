const buckets = new Map();

const rateLimit = ({ windowMs, max, keyPrefix }) => {
    return (req, res, next) => {
        const now = Date.now();
        const key = `${keyPrefix}:${req.ip || req.socket.remoteAddress || 'unknown'}`;
        let bucket = buckets.get(key);

        if (!bucket || bucket.resetAt <= now) {
            bucket = { count: 0, resetAt: now + windowMs };
            buckets.set(key, bucket);
        }

        if (bucket.count >= max) {
            return res.status(429).json({
                message: 'Trop de tentatives. Réessayez plus tard.',
            });
        }

        bucket.count += 1;

        if (buckets.size > 10000) {
            for (const [storedKey, value] of buckets) {
                if (value.resetAt <= now) buckets.delete(storedKey);
            }
        }

        next();
    };
};

module.exports = rateLimit;
