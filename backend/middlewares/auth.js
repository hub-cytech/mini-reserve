const { query } = require('../utils/query');
const { verifyToken } = require('../utils/token');

const authenticate = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization || '';
        const token = authorization.startsWith('Bearer ')
            ? authorization.slice(7)
            : null;
        const userId = token ? verifyToken(token) : null;

        if (!userId) {
            return res.status(401).json({
                message: 'Authentification requise',
            });
        }

        const users = await query(
            'SELECT id, nom, email, role FROM users WHERE id = ?',
            [userId],
        );

        if (users.length === 0) {
            return res.status(401).json({ message: 'Compte introuvable' });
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
