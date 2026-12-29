const db = require('../db');
const { normalizeImageUrl } = require('../utils/images');

// Consulter les chambres
const getChambres = (req, res) => {

    db.query('SELECT * FROM chambres', (error, results) => {

        if (error) {
            return res.status(500).json({
                message: 'Une erreur interne est survenue.'
            });
        }

        res.status(200).json(results);
    });

};

// Ajouter une chambre
const createChambre = (req, res) => {

    const { numero, prix, image_url } = req.body || {};
    const imageUrl = normalizeImageUrl(image_url);
    if (imageUrl === undefined) {
        return res.status(400).json({ message: 'URL image invalide' });
    }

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

    const sql = 'INSERT INTO chambres (numero, prix, image_url) VALUES (?, ?, ?)';

    db.query(sql, [numero, prix, imageUrl], (error, results) => {

        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: "Ce numéro de chambre existe déjà"
                });
            }

            return res.status(500).json({
                message: 'Une erreur interne est survenue.'
            });
        }

        res.status(201).json({
            message: "Chambre ajoutée avec succès",
            id: results.insertId
        });
    });
};

// Modifier une chambre
const updateChambre = (req, res) => {

    const id = req.params.id;
    const { numero, prix, image_url } = req.body || {};
    const imageUrl = normalizeImageUrl(image_url);
    if (imageUrl === undefined) {
        return res.status(400).json({ message: 'URL image invalide' });
    }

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

    const sql = 'UPDATE chambres SET numero = ?, prix = ?, image_url = ? WHERE id = ?';

    db.query(sql, [numero, prix, imageUrl, id], (error, results) => {

        if (error) {

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: "Ce numéro de chambre existe déjà"
                });
            }

            return res.status(500).json({
                message: 'Une erreur interne est survenue.'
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

};

// Supprimer une chambre
const deleteChambre = (req, res) => {

    const id = req.params.id;

    const sqlReservations = `
        SELECT id
        FROM reservations
        WHERE chambre_id = ?
    `;

    db.query(sqlReservations, [id], (error, reservations) => {

        if (error) {
            return res.status(500).json({
                message: 'Une erreur interne est survenue.'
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
                    message: 'Une erreur interne est survenue.'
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

};

module.exports = {
    getChambres,
    createChambre,
    updateChambre,
    deleteChambre
};