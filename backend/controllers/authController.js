const { query } = require('../utils/query');
const { hashPassword, verifyPassword } = require('../utils/password');
const { createToken } = require('../utils/token');
const { asyncHandler, httpError } = require('../utils/http');

const publicUser = (user) => ({
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role,
});

const register = asyncHandler(async (req, res) => {
    const { nom, email, password } = req.body;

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

    if (password.length < 8) {
        throw httpError(400, 'Le mot de passe doit contenir au moins 8 caractères');
    }

    const existingUsers = await query(
        'SELECT id FROM users WHERE email = ?',
        [normalizedEmail],
    );

    if (existingUsers.length > 0) {
        throw httpError(409, 'Cet email est déjà utilisé');
    }

    const passwordHash = await hashPassword(password);

    await query('START TRANSACTION');

    try {
        const result = await query(
            'INSERT INTO users (nom, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [nom.trim(), normalizedEmail, passwordHash, 'client'],
        );
        const userId = result.insertId;

        await query('INSERT INTO clients (user_id) VALUES (?)', [userId]);
        await query('COMMIT');

        const user = {
            id: userId,
            nom: nom.trim(),
            email: normalizedEmail,
            role: 'client',
        };

        res.status(201).json({
            message: 'Compte créé avec succès',
            token: createToken(userId),
            user,
        });
    } catch (error) {
        await query('ROLLBACK');

        if (error.code === 'ER_DUP_ENTRY') {
            throw httpError(409, 'Cet email est déjà utilisé');
        }

        throw error;
    }
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (typeof email !== 'string' || typeof password !== 'string') {
        throw httpError(400, 'Email et mot de passe sont obligatoires');
    }

    const users = await query('SELECT * FROM users WHERE email = ?', [
        email.trim().toLowerCase(),
    ]);

    if (users.length === 0) {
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

    res.status(200).json({
        message: 'Connexion réussie',
        token: createToken(user.id),
        user,
    });
});

const logout = (req, res) => {
    res.status(200).json({ message: 'Déconnexion réussie' });
};

const me = (req, res) => {
    res.status(200).json({ user: publicUser(req.user) });
};

const updateProfile = asyncHandler(async (req, res) => {
    const { nom, email } = req.body;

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
        user: {
            ...req.user,
            nom: nom.trim(),
            email: normalizedEmail,
        },
    });
});

module.exports = {
    register,
    login,
    logout,
    me,
    updateProfile,
};
