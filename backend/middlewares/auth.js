const { query } = require('../utils/query');
const { verifyToken } = require('../utils/token');
const { readAuthCookie } = require('../utils/cookies');

const authenticate = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization || '';
        const bearerToken = authorization.startsWith('Bearer ')
            ? authorization.slice(7)
            : null;
        const token = bearerToken || readAuthCookie(req);
        const payload = token ? verifyToken(token) : null;

        if (!payload) {
            return res.status(401).json({
                message: 'Authentification requise',
            });
        }

        const users = await query(
            'SELECT id, nom, email, role, token_version FROM users WHERE id = ?',
            [payload.userId],
        );

        if (users.length === 0 || users[0].token_version !== payload.tokenVersion) {
            return res.status(401).json({ message: 'Session invalide ou expirée' });
        }

        req.user = users[0];
        next();
    } catch (error) {
        next(error);
    }
};

const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès refusé pour ce rôle',
            });
        }

        next();
    };
};

module.exports = { authenticate, requireRole };
