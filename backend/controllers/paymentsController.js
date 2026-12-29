const { query, withTransaction } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');

const getPayments = asyncHandler(async (req, res) => {
    const isClient = req.user.role === 'client';
    const payments = await query(
        `SELECT payments.id, payments.reservation_id, payments.montant,
                payments.statut, payments.est_simulation, payments.created_at
         FROM payments
         INNER JOIN reservations ON reservations.id = payments.reservation_id
         ${isClient ? 'WHERE reservations.user_id = ?' : ''}
         ORDER BY payments.id DESC`,
        isClient ? [req.user.id] : [],
    );

    res.status(200).json(payments);
});

const simulatePayment = asyncHandler(async (req, res) => {
    const { reservation_id, simulation } = req.body || {};

    if (!Number.isInteger(reservation_id) || !['paye', 'refuse'].includes(simulation)) {
        throw httpError(400, 'Réservation et simulation de paiement invalides');
    }

    const isClient = req.user.role === 'client';
    const payment = await withTransaction(async (txQuery) => {
        let sql = `
            SELECT reservations.id, reservations.user_id, reservations.statut, chambres.prix,
                   DATEDIFF(reservations.date_depart, reservations.date_arrivee) AS nuits
            FROM reservations
            INNER JOIN chambres ON chambres.id = reservations.chambre_id
            WHERE reservations.id = ?
        `;
        const params = [reservation_id];

        if (isClient) {
            sql += ' AND reservations.user_id = ?';
            params.push(req.user.id);
        }

        sql += ' FOR UPDATE';
        const reservations = await txQuery(sql, params);

        if (reservations.length === 0) {
            throw httpError(404, 'Réservation introuvable');
        }

        const reservation = reservations[0];

        if (reservation.statut !== 'confirmee') {
            throw httpError(409, 'Seule une réservation confirmée peut être payée');
        }

        if (reservation.nuits <= 0) {
            throw httpError(400, 'La période de réservation est invalide');
        }

        const existingPayments = await txQuery(
            'SELECT id FROM payments WHERE reservation_id = ? FOR UPDATE',
            [reservation_id],
        );

        if (existingPayments.length > 0) {
            throw httpError(409, 'Une simulation ou un paiement existe déjà pour cette réservation');
        }

        const montant = Number(reservation.prix) * reservation.nuits;
        const result = await txQuery(
            'INSERT INTO payments (reservation_id, montant, statut, est_simulation) VALUES (?, ?, ?, TRUE)',
            [reservation_id, montant, simulation],
        );

        return {
            id: result.insertId,
            reservation_id,
            montant,
            statut: simulation,
            est_simulation: true,
        };
    });

    res.status(201).json({
        message:
            simulation === 'paye'
                ? 'Simulation de paiement acceptée (aucun paiement réel)'
                : 'Simulation de refus enregistrée (aucun paiement réel)',
        payment,
    });
});

module.exports = { getPayments, simulatePayment };
