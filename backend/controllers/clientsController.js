const { query } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');

const getClients = asyncHandler(async (req, res) => {
    const clients = await query(`
        SELECT
            users.id,
            users.nom,
            users.email,
            clients.telephone,
            clients.adresse,
            COUNT(reservations.id) AS nombre_reservations
        FROM users
        LEFT JOIN clients ON clients.user_id = users.id
        LEFT JOIN reservations ON reservations.user_id = users.id
        WHERE users.role = 'client'
        GROUP BY users.id, users.nom, users.email, clients.telephone, clients.adresse
        ORDER BY users.id DESC
    `);

    res.status(200).json(clients);
});

const updateClient = asyncHandler(async (req, res) => {
    const { nom, email, telephone, adresse } = req.body;

    if (
        typeof nom !== 'string' ||
        nom.trim() === '' ||
        typeof email !== 'string' ||
        !/^\S+@\S+\.\S+$/.test(email.trim())
    ) {
        throw httpError(400, 'Nom et email valides sont obligatoires');
    }

    const userId = Number(req.params.id);
    const normalizedEmail = email.trim().toLowerCase();

    try {
        await query('UPDATE users SET nom = ?, email = ? WHERE id = ? AND role = ?', [
            nom.trim(),
            normalizedEmail,
            userId,
            'client',
        ]);
        await query(
            `INSERT INTO clients (user_id, telephone, adresse)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE telephone = ?, adresse = ?`,
            [userId, telephone || null, adresse || null, telephone || null, adresse || null],
        );
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            throw httpError(409, 'Cet email est déjà utilisé');
        }

        throw error;
    }

    res.status(200).json({ message: 'Client modifié avec succès' });
});

const deleteClient = asyncHandler(async (req, res) => {
    const userId = Number(req.params.id);
    const reservations = await query(
        'SELECT id FROM reservations WHERE user_id = ?',
        [userId],
    );

    if (reservations.length > 0) {
        throw httpError(409, 'Impossible de supprimer un client qui possède des réservations');
    }

    const result = await query("DELETE FROM users WHERE id = ? AND role = 'client'", [userId]);

    if (result.affectedRows === 0) {
        throw httpError(404, 'Client introuvable');
    }

    res.status(200).json({ message: 'Client supprimé avec succès' });
});

module.exports = { getClients, updateClient, deleteClient };
