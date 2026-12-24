const db = require('./db');
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


// Consulter les chambres
app.get('/api/chambres', (req, res) => {

    db.query('SELECT * FROM chambres', (error, results) => {

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        res.status(200).json(results);
    });

});

// Ajouter une chambre
app.post('/api/chambres', (req, res) => {
    const { numero, prix } = req.body;

    if (!numero || prix === undefined) {
        return res.status(400).json({
            message: "Le numéro et le prix sont obligatoires"
        });
    }

    if (prix <= 0) {
        return res.status(400).json({
            message: "Le prix doit être supérieur à zéro"
        });
    }

    if (typeof prix !== 'number' || !Number.isFinite(prix)) {
        return res.status(400).json({
            message: "Le prix doit être un nombre valide"
        });
    }

    if (typeof numero !== 'string' || numero.trim() === '') {
        return res.status(400).json({
            message: "Le numéro de chambre doit être une chaîne de caractères non vide"
        });
    }

    const sql = 'INSERT INTO chambres (numero, prix) VALUES (?, ?)';

    db.query(sql, [numero, prix], (error, results) => {

        if (error) {

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: "Ce numéro de chambre existe déjà"
                });
            }

            return res.status(500).json({
                message: error.message
            });
        }

        res.status(201).json({
            message: "Chambre ajoutée avec succès",
            id: results.insertId
        });

    });
});

// Modifier une chambre
app.put('/api/chambres/:id', (req, res) => {

    const id = req.params.id;
    const { numero, prix } = req.body;

    if (!numero || prix === undefined) {
        return res.status(400).json({
            message: "Le numéro et le prix sont obligatoires"
        });
    }

    if (typeof numero !== 'string' || numero.trim() === '') {
        return res.status(400).json({
            message: "Le numéro de chambre doit être une chaîne de caractères non vide"
        });
    }

    if (typeof prix !== 'number' || !Number.isFinite(prix) || prix <= 0) {
        return res.status(400).json({
            message: "Le prix doit être un nombre valide et supérieur à zéro"
        });
    }

    const sql = 'UPDATE chambres SET numero = ?, prix = ? WHERE id = ?';

    db.query(sql, [numero, prix, id], (error, results) => {

        if (error) {

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: "Ce numéro de chambre existe déjà"
                });
            }

            return res.status(500).json({
                message: error.message
            });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({
                message: "Chambre introuvable"
            });
        }

        res.status(200).json({
            message: "Chambre modifiée avec succès"
        });

    });

});

// Supprimer une chambre
app.delete('/api/chambres/:id', (req, res) => {

    const id = req.params.id;

    const sqlReservations = `
        SELECT id
        FROM reservations
        WHERE chambre_id = ?
    `;

    db.query(sqlReservations, [id], (error, reservations) => {

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        if (reservations.length > 0) {
            return res.status(409).json({
                message: "Impossible de supprimer cette chambre : elle possède des réservations"
            });
        }

        const sqlDelete = 'DELETE FROM chambres WHERE id = ?';

        db.query(sqlDelete, [id], (error, results) => {

            if (error) {
                return res.status(500).json({
                    message: error.message
                });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    message: "Chambre introuvable"
                });
            }

            res.status(200).json({
                message: "Chambre supprimée avec succès"
            });

        });

    });

});

// Consulter les reservations
app.get('/api/reservations', (req, res) => {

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

});

// Fonction qui vérifie la validité d'une date dans le calendrier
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
app.post('/api/reservations', (req, res) => {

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

        db.query(sqlDisponibilite,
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

                db.query(sqlInsert,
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
});

// Modifier une reservation
app.put('/api/reservations/:id', (req, res) => {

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

    const sqlReservation = 'SELECT id FROM reservations WHERE id = ?';

    db.query(sqlReservation, [id], (error, reservations) => {

        if (error) {
            return res.status(500).json({ message: error.message });
        }

        if (reservations.length === 0) {
            return res.status(404).json({
                message: "Réservation introuvable"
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
});

// Supprimer une reservation
app.delete('/api/reservations/:id', (req, res) => {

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

});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});