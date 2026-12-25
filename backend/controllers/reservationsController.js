const db = require('../db');

// Consulter les réservations
const getReservations = (req, res) => {

    const sql = `
        SELECT
            reservations.id,
            reservations.nom_client,
            reservations.date_arrivee,
            reservations.date_depart,
            reservations.statut,
            chambres.numero AS numero_chambre
        FROM reservations
        INNER JOIN chambres
        ON reservations.chambre_id = chambres.id
    `;

    db.query(sql, (error, results) => {

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        res.status(200).json(results);

    });

};

// Vérifier la validité d'une date dans le calendrier
function dateValide(date) {
    const [annee, mois, jour] = date.split('-').map(Number);

    const dateTest = new Date(Date.UTC(annee, mois - 1, jour));

    return (
        dateTest.getUTCFullYear() === annee &&
        dateTest.getUTCMonth() === mois - 1 &&
        dateTest.getUTCDate() === jour
    );
}

// Ajouter une reservation
const createReservation = (req, res) => {

    const { nom_client, date_arrivee, date_depart, chambre_id } = req.body;

    if (!nom_client || !date_arrivee || !date_depart || chambre_id === undefined) {
        return res.status(400).json({
            message: "Tous les champs sont obligatoires"
        });
    }

    if (typeof nom_client !== 'string' || nom_client.trim() === '') {
        return res.status(400).json({
            message: "Le nom du client doit être une chaîne de caractères non vide"
        });
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateRegex.test(date_arrivee) || !dateRegex.test(date_depart)) {
        return res.status(400).json({
            message: "Les dates doivent respecter le format AAAA-MM-JJ"
        });
    }

    if (!dateValide(date_arrivee) || !dateValide(date_depart)) {
        return res.status(400).json({
            message: "Une ou plusieurs dates sont invalides"
        });
    }

    if (date_depart <= date_arrivee) {
        return res.status(400).json({
            message: "La date de départ doit être après la date d'arrivée"
        });
    }

    if (!Number.isInteger(chambre_id) || chambre_id <= 0) {
        return res.status(400).json({
            message: "L'identifiant de la chambre doit être un entier positif"
        });
    }

    const sql = 'SELECT id FROM chambres WHERE id = ?';

    db.query(sql, [chambre_id], (error, results) => {

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Chambre introuvable"
            });
        }

        const sqlDisponibilite = `
            SELECT id
            FROM reservations
            WHERE chambre_id = ?
            AND statut = 'confirmee'
            AND date_arrivee < ?
            AND date_depart > ?
        `;

        db.query(
            sqlDisponibilite,
            [chambre_id, date_depart, date_arrivee],
            (error, disponibilite) => {

                if (error) {
                    return res.status(500).json({
                        message: error.message
                    });
                }

                if (disponibilite.length > 0) {
                    return res.status(409).json({
                        message: "Chambre déjà réservée sur cette période"
                    });
                }

                const sqlInsert = `
                    INSERT INTO reservations
                    (nom_client, date_arrivee, date_depart, chambre_id)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(
                    sqlInsert,
                    [nom_client, date_arrivee, date_depart, chambre_id],
                    (error, results) => {

                        if (error) {
                            return res.status(500).json({
                                message: error.message
                            });
                        }

                        res.status(201).json({
                            message: "Réservation ajoutée avec succès",
                            id: results.insertId
                        });

                    }
                );

            }
        );

    });

};

// Modifier une reservation
const updateReservation = (req, res) => {

    const id = req.params.id;
    const { nom_client, date_arrivee, date_depart, chambre_id } = req.body;

    if (!nom_client || !date_arrivee || !date_depart || chambre_id === undefined) {
        return res.status(400).json({
            message: "Tous les champs sont obligatoires"
        });
    }

    if (typeof nom_client !== 'string' || nom_client.trim() === '') {
        return res.status(400).json({
            message: "Le nom du client doit être une chaîne de caractères non vide"
        });
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateRegex.test(date_arrivee) || !dateRegex.test(date_depart)) {
        return res.status(400).json({
            message: "Les dates doivent respecter le format AAAA-MM-JJ"
        });
    }

    if (!dateValide(date_arrivee) || !dateValide(date_depart)) {
        return res.status(400).json({
            message: "Une ou plusieurs dates sont invalides"
        });
    }

    if (date_depart <= date_arrivee) {
        return res.status(400).json({
            message: "La date de départ doit être après la date d'arrivée"
        });
    }

    if (!Number.isInteger(chambre_id) || chambre_id <= 0) {
        return res.status(400).json({
            message: "L'identifiant de la chambre doit être un entier positif"
        });
    }

    const sqlReservation = 'SELECT id, statut FROM reservations WHERE id = ?';

    db.query(sqlReservation, [id], (error, reservations) => {

        if (error) {
            return res.status(500).json({ message: error.message });
        }

        if (reservations.length === 0) {
            return res.status(404).json({
                message: "Réservation introuvable"
            });
        }

        if (reservations[0].statut === 'annulee') {
            return res.status(409).json({
                message: "Impossible de modifier une réservation annulée"
            });
        }

        const sqlChambre = 'SELECT id FROM chambres WHERE id = ?';

        db.query(sqlChambre, [chambre_id], (error, chambres) => {

            if (error) {
                return res.status(500).json({ message: error.message });
            }

            if (chambres.length === 0) {
                return res.status(404).json({ message: "Chambre introuvable" });
            }

            const sqlDisponibilite = `
                SELECT id
                FROM reservations
                WHERE chambre_id = ?
                AND statut = 'confirmee'
                AND date_arrivee < ?
                AND date_depart > ?
                AND id <> ?
            `;

            db.query(
                sqlDisponibilite,
                [chambre_id, date_depart, date_arrivee, id],
                (error, disponibilite) => {

                    if (error) {
                        return res.status(500).json({ message: error.message });
                    }

                    if (disponibilite.length > 0) {
                        return res.status(409).json({
                            message: "Chambre déjà réservée sur cette période"
                        });
                    }

                    const sqlUpdate = `
                        UPDATE reservations
                        SET nom_client = ?,
                            date_arrivee = ?,
                            date_depart = ?,
                            chambre_id = ?
                        WHERE id = ?
                    `;

                    db.query(
                        sqlUpdate,
                        [nom_client, date_arrivee, date_depart, chambre_id, id],
                        (error, results) => {

                            if (error) {
                                return res.status(500).json({ message: error.message });
                            }

                            if (results.affectedRows === 0) {
                                return res.status(404).json({
                                    message: "Réservation introuvable"
                                });
                            }

                            res.status(200).json({
                                message: "Réservation modifiée avec succès"
                            });

                        }
                    );

                }
            );

        });

    });

};

// Modifier uniquement le statut d'une réservation
const updateReservationStatus = (req, res) => {

    const id = req.params.id;
    const { statut } = req.body;

    if (!['confirmee', 'annulee'].includes(statut)) {
        return res.status(400).json({
            message: "Statut invalide. Utilisez confirmee ou annulee"
        });
    }

    const sqlReservation = `
        SELECT id, date_arrivee, date_depart, chambre_id, statut
        FROM reservations
        WHERE id = ?
    `;

    db.query(sqlReservation, [id], (error, reservations) => {

        if (error) {
            return res.status(500).json({ message: error.message });
        }

        if (reservations.length === 0) {
            return res.status(404).json({
                message: "Réservation introuvable"
            });
        }

        const reservation = reservations[0];

        if (statut === 'confirmee' && reservation.statut === 'annulee') {

            const sqlDisponibilite = `
                SELECT id
                FROM reservations
                WHERE chambre_id = ?
                AND statut = 'confirmee'
                AND date_arrivee < ?
                AND date_depart > ?
                AND id <> ?
            `;

            db.query(
                sqlDisponibilite,
                [
                    reservation.chambre_id,
                    reservation.date_depart,
                    reservation.date_arrivee,
                    id
                ],
                (error, disponibilite) => {

                    if (error) {
                        return res.status(500).json({ message: error.message });
                    }

                    if (disponibilite.length > 0) {
                        return res.status(409).json({
                            message: "Impossible de réactiver : chambre déjà réservée sur cette période"
                        });
                    }

                    mettreAJourStatut();
                }
            );

            return;
        }

        function mettreAJourStatut() {

            const sqlUpdate = `
                UPDATE reservations
                SET statut = ?
                WHERE id = ?
            `;

            db.query(sqlUpdate, [statut, id], (error) => {

                if (error) {
                    return res.status(500).json({ message: error.message });
                }

                res.status(200).json({
                    message: statut === 'annulee'
                        ? "Réservation annulée avec succès"
                        : "Réservation confirmée avec succès"
                });

            });
        }

        mettreAJourStatut();

    });

};

// Supprimer une reservation
const deleteReservation = (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM reservations WHERE id = ?';

    db.query(sql, [id], (error, results) => {

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({
                message: "Réservation introuvable"
            });
        }

        res.status(200).json({
            message: "Réservation supprimée avec succès"
        });

    });

};

module.exports = {
    getReservations,
    createReservation,
    updateReservation,
    updateReservationStatus,
    deleteReservation
}