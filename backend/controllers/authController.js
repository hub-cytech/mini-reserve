const { query, withTransaction } = require('../utils/query');
const { hashPassword, verifyPassword } = require('../utils/password');
const { createToken, verifyToken } = require('../utils/token');
const { setAuthCookie, clearAuthCookie, readRequestToken } = require('../utils/cookies');
const { asyncHandler, httpError } = require('../utils/http');
const crypto = require('crypto');

const dummySalt = '0123456789abcdef0123456789abcdef';
const dummyPasswordHash = `${dummySalt}:${crypto.scryptSync('dummy-password', dummySalt, 64).toString('hex')}`;

const publicUser = (user) => ({
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role,
});

const register = asyncHandler(async (req, res) => {
    const { nom, email, password } = req.body || {};

    if (
        typeof nom !== 'string' ||
        nom.trim() === '' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw httpError(400, 'Nom, email et mot de passe sont obligatoires');
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
        throw httpError(400, 'Email invalide');
    }

    if (password.length < 8 || password.length > 128) {
        throw httpError(400, 'Le mot de passe doit contenir entre 8 et 128 caractères');
    }

    const existingUsers = await query(
        'SELECT id FROM users WHERE email = ?',
        [normalizedEmail],
    );

    if (existingUsers.length > 0) {
        throw httpError(409, 'Cet email est déjà utilisé');
    }

    const passwordHash = await hashPassword(password);

    try {
        const user = await withTransaction(async (txQuery) => {
            const result = await txQuery(
                'INSERT INTO users (nom, email, password_hash, role) VALUES (?, ?, ?, ?)',
                [nom.trim(), normalizedEmail, passwordHash, 'client'],
            );
            const userId = result.insertId;

            await txQuery('INSERT INTO clients (user_id) VALUES (?)', [userId]);

            return {
                id: userId,
                nom: nom.trim(),
                email: normalizedEmail,
                role: 'client',
            };
        });

        setAuthCookie(res, createToken(user.id, 0));
        res.status(201).json({
            message: 'Compte créé avec succès',
            user: publicUser(user),
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            throw httpError(409, 'Cet email est déjà utilisé');
        }

        throw error;
    }
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string') {
        throw httpError(400, 'Email et mot de passe sont obligatoires');
    }

    if (password.length > 128) {
        throw httpError(401, 'Email ou mot de passe incorrect');
    }

    const users = await query('SELECT * FROM users WHERE email = ?', [
        email.trim().toLowerCase(),
    ]);

    if (users.length === 0) {
        await verifyPassword(password, dummyPasswordHash);
        throw httpError(401, 'Email ou mot de passe incorrect');
    }

    const validPassword = await verifyPassword(
        password,
        users[0].password_hash,
    );

    if (!validPassword) {
        throw httpError(401, 'Email ou mot de passe incorrect');
    }

    const user = publicUser(users[0]);

    setAuthCookie(res, createToken(user.id, users[0].token_version));
    res.status(200).json({
        message: 'Connexion réussie',
        user,
    });
});

const logout = asyncHandler(async (req, res) => {
    const token = readRequestToken(req);
    const payload = token ? verifyToken(token) : null;

    if (payload) {
        const users = await query(
            'SELECT token_version FROM users WHERE id = ?',
            [payload.userId],
        );

        if (users.length > 0 && users[0].token_version === payload.tokenVersion) {
            await query(
                'UPDATE users SET token_version = token_version + 1 WHERE id = ?',
                [payload.userId],
            );
        }
    }

    clearAuthCookie(res);
    res.status(200).json({ message: 'Déconnexion réussie' });
});

const me = (req, res) => {
    res.status(200).json({ user: publicUser(req.user) });
};

const updateProfile = asyncHandler(async (req, res) => {
    const { nom, email } = req.body || {};

    if (
        typeof nom !== 'string' ||
        nom.trim() === '' ||
        typeof email !== 'string' ||
        !/^\S+@\S+\.\S+$/.test(email.trim())
    ) {
        throw httpError(400, 'Nom et email valides sont obligatoires');
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        await query('UPDATE users SET nom = ?, email = ? WHERE id = ?', [
            nom.trim(),
            normalizedEmail,
            req.user.id,
        ]);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            throw httpError(409, 'Cet email est déjà utilisé');
        }

        throw error;
    }

    res.status(200).json({
        message: 'Profil modifié avec succès',
        user: publicUser({
            ...req.user,
            nom: nom.trim(),
            email: normalizedEmail,
        }),
    });
});

module.exports = {
    register,
    login,
    logout,
    me,
    updateProfile,
};
