const { query } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');

const getPayments = asyncHandler(async (req, res) => {
    const isClient = req.user.role === 'client';
    const payments = await query(
        `SELECT payments.id, payments.reservation_id, payments.montant,
                payments.statut, payments.created_at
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

    const reservations = await query(
        `SELECT reservations.id, reservations.user_id, chambres.prix,
                DATEDIFF(reservations.date_depart, reservations.date_arrivee) AS nuits
         FROM reservations
         INNER JOIN chambres ON chambres.id = reservations.chambre_id
         WHERE reservations.id = ?`,
        [reservation_id],
    );

    if (reservations.length === 0) {
        throw httpError(404, 'Réservation introuvable');
    }

    const reservation = reservations[0];

    if (req.user.role === 'client' && reservation.user_id !== req.user.id) {
        throw httpError(403, 'Tu ne peux pas payer cette réservation');
    }

    if (reservation.nuits <= 0) {
        throw httpError(400, 'La période de réservation est invalide');
    }

    const montant = Number(reservation.prix) * reservation.nuits;
    const result = await query(
        'INSERT INTO payments (reservation_id, montant, statut) VALUES (?, ?, ?)',
        [reservation_id, montant, simulation],
    );

    res.status(201).json({
        message:
            simulation === 'paye'
                ? 'Simulation de paiement acceptée'
                : 'Simulation de paiement refusée',
        payment: {
            id: result.insertId,
            reservation_id,
            montant,
            statut: simulation,
        },
    });
});

module.exports = { getPayments, simulatePayment };
