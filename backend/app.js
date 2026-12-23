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
    const sql = 'INSERT INTO chambres (numero, prix) VALUES (?, ?)';

    db.query(sql, [numero, prix], (error, results) => {

        if (error) {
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

    const sql = 'UPDATE chambres SET numero = ?, prix = ? WHERE id = ?';

    db.query(sql, [numero, prix, id], (error, results) => {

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
            message: "Chambre modifiée avec succès"
        });

    });

});

// Supprimer une chambre
app.delete('/api/chambres/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM chambres WHERE id = ?';

    db.query(sql, [id], (error, results) => {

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

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});