const { query, withTransaction } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');

function dateValide(date) {
    const [annee, mois, jour] = date.split('-').map(Number);
    const dateTest = new Date(Date.UTC(annee, mois - 1, jour));

    return (
        dateTest.getUTCFullYear() === annee &&
        dateTest.getUTCMonth() === mois - 1 &&
        dateTest.getUTCDate() === jour
    );
}

const validateReservation = (body, user) => {
    const isClient = user.role === 'client';
    const nomClient = isClient ? user.nom : body.nom_client;
    const { date_arrivee, date_depart, chambre_id } = body;

    if (!nomClient || !date_arrivee || !date_depart || chambre_id === undefined) {
        throw httpError(400, 'Tous les champs sont obligatoires');
    }

    if (typeof nomClient !== 'string' || nomClient.trim() === '') {
        throw httpError(400, 'Le nom du client doit être une chaîne non vide');
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (
        typeof date_arrivee !== 'string' ||
        typeof date_depart !== 'string' ||
        !dateRegex.test(date_arrivee) ||
        !dateRegex.test(date_depart)
    ) {
        throw httpError(400, 'Les dates doivent respecter le format AAAA-MM-JJ');
    }

    if (!dateValide(date_arrivee) || !dateValide(date_depart)) {
        throw httpError(400, 'Une ou plusieurs dates sont invalides');
    }

    if (date_depart <= date_arrivee) {
        throw httpError(400, "La date de départ doit être après la date d'arrivée");
    }

    if (!Number.isInteger(chambre_id) || chambre_id <= 0) {
        throw httpError(400, "L'identifiant de la chambre doit être un entier positif");
    }

    return {
        nom_client: isClient ? user.nom : nomClient.trim(),
        date_arrivee,
        date_depart,
        chambre_id,
        user_id: isClient ? user.id : null,
    };
};

const findReservation = async (id, dbQuery = query, forUpdate = false, userId = null) => {
    let sql = 'SELECT * FROM reservations WHERE id = ?';
    const params = [id];

    if (userId !== null) {
        sql += ' AND user_id = ?';
        params.push(userId);
    }

    if (forUpdate) {
        sql += ' FOR UPDATE';
    }

    const reservations = await dbQuery(sql, params);

    if (reservations.length === 0) {
        throw httpError(404, 'Réservation introuvable');
    }

    return reservations[0];
};

const lockChambres = async (dbQuery, chambreIds) => {
    const ids = [...new Set(chambreIds)].sort((a, b) => a - b);

    if (ids.length === 0) return;

    const placeholders = ids.map(() => '?').join(', ');
    const chambres = await dbQuery(
        `SELECT id FROM chambres WHERE id IN (${placeholders}) ORDER BY id FOR UPDATE`,
        ids,
    );

    if (chambres.length !== ids.length) {
        throw httpError(404, 'Chambre introuvable');
    }
};

const ensureAvailable = async (
    dbQuery,
    chambreId,
    dateArrivee,
    dateDepart,
    excludeId = null,
    message = 'Chambre déjà réservée sur cette période',
) => {
    let sql = `
        SELECT id
        FROM reservations
        WHERE chambre_id = ?
        AND statut = 'confirmee'
        AND date_arrivee < ?
        AND date_depart > ?
    `;
    const params = [chambreId, dateDepart, dateArrivee];

    if (excludeId !== null) {
        sql += ' AND id <> ?';
        params.push(excludeId);
    }

    const reservations = await dbQuery(sql, params);

    if (reservations.length > 0) {
        throw httpError(409, message);
    }
};

const getReservations = asyncHandler(async (req, res) => {
    const isClient = req.user.role === 'client';
    const sql = `
        SELECT
            reservations.id,
            reservations.nom_client,
            reservations.date_arrivee,
            reservations.date_depart,
            reservations.statut,
            reservations.user_id,
            chambres.numero AS numero_chambre,
            chambres.prix AS prix_chambre
        FROM reservations
        INNER JOIN chambres ON reservations.chambre_id = chambres.id
        ${isClient ? 'WHERE reservations.user_id = ?' : ''}
        ORDER BY reservations.id DESC
    `;
    const reservations = await query(sql, isClient ? [req.user.id] : []);

    res.status(200).json(reservations);
});

const createReservation = asyncHandler(async (req, res) => {
    const reservation = validateReservation(req.body || {}, req.user);

    const result = await withTransaction(async (txQuery) => {
        await lockChambres(txQuery, [reservation.chambre_id]);
        await ensureAvailable(
            txQuery,
            reservation.chambre_id,
            reservation.date_arrivee,
            reservation.date_depart,
        );

        return txQuery(
            `INSERT INTO reservations
            (nom_client, date_arrivee, date_depart, statut, chambre_id, user_id)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                reservation.nom_client,
                reservation.date_arrivee,
                reservation.date_depart,
                'confirmee',
                reservation.chambre_id,
                reservation.user_id,
            ],
        );
    });

    res.status(201).json({
        message: 'Réservation ajoutée avec succès',
        id: result.insertId,
    });
});

const updateReservation = asyncHandler(async (req, res) => {
    if (req.user.role !== 'admin') {
        throw httpError(403, 'Seul un administrateur peut modifier une réservation');
    }

    const data = validateReservation(req.body || {}, req.user);

    await withTransaction(async (txQuery) => {
        const reservation = await findReservation(req.params.id, txQuery, true);

        if (reservation.statut === 'annulee') {
            throw httpError(409, 'Impossible de modifier une réservation annulée');
        }

        await lockChambres(txQuery, [reservation.chambre_id, data.chambre_id]);
        await ensureAvailable(
            txQuery,
            data.chambre_id,
            data.date_arrivee,
            data.date_depart,
            Number(req.params.id),
        );

        await txQuery(
            `UPDATE reservations
            SET nom_client = ?, date_arrivee = ?, date_depart = ?, chambre_id = ?
            WHERE id = ?`,
            [
                data.nom_client,
                data.date_arrivee,
                data.date_depart,
                data.chambre_id,
                req.params.id,
            ],
        );
    });

    res.status(200).json({ message: 'Réservation modifiée avec succès' });
});

const updateReservationStatus = asyncHandler(async (req, res) => {
    const { statut } = req.body || {};

    if (!['confirmee', 'annulee'].includes(statut)) {
        throw httpError(400, 'Statut invalide. Utilisez confirmee ou annulee');
    }

    await withTransaction(async (txQuery) => {
        const isClient = req.user.role === 'client';
        const reservation = await findReservation(
            req.params.id,
            txQuery,
            true,
            isClient ? req.user.id : null,
        );

        if (isClient && statut !== 'annulee') {
            throw httpError(403, 'Un client ne peut qu’annuler sa réservation');
        }

        if (statut === 'confirmee' && reservation.statut === 'annulee') {
            await lockChambres(txQuery, [reservation.chambre_id]);
            await ensureAvailable(
                txQuery,
                reservation.chambre_id,
                reservation.date_arrivee,
                reservation.date_depart,
                Number(req.params.id),
                'Impossible de réactiver : chambre déjà réservée sur cette période',
            );
        }

        await txQuery('UPDATE reservations SET statut = ? WHERE id = ?', [
            statut,
            req.params.id,
        ]);
    });

    res.status(200).json({
        message:
            statut === 'annulee'
                ? 'Réservation annulée avec succès'
                : 'Réservation confirmée avec succès',
    });
});

const deleteReservation = asyncHandler(async (req, res) => {
    if (req.user.role !== 'admin') {
        throw httpError(403, 'Seul un administrateur peut supprimer une réservation');
    }

    const result = await query('DELETE FROM reservations WHERE id = ?', [
        req.params.id,
    ]);

    if (result.affectedRows === 0) {
        throw httpError(404, 'Réservation introuvable');
    }

    res.status(200).json({ message: 'Réservation supprimée avec succès' });
});

module.exports = {
    getReservations,
    createReservation,
    updateReservation,
    updateReservationStatus,
    deleteReservation,
};
