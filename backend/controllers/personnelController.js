const { query } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');

const validatePersonnel = (body) => {
    const { nom, fonction, email, actif } = body;

    if (
        typeof nom !== 'string' ||
        nom.trim() === '' ||
        typeof fonction !== 'string' ||
        fonction.trim() === ''
    ) {
        throw httpError(400, 'Le nom et la fonction sont obligatoires');
    }

    if (email !== undefined && email !== null && typeof email !== 'string') {
        throw httpError(400, 'Email invalide');
    }

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
        throw httpError(400, 'Email invalide');
    }

    if (actif !== undefined && typeof actif !== 'boolean') {
        throw httpError(400, 'Le statut actif doit être un booléen');
    }

    return {
        nom: nom.trim(),
        fonction: fonction.trim(),
        email: email || null,
        actif: actif === undefined ? true : actif,
    };
};

const getPersonnel = asyncHandler(async (req, res) => {
    const personnel = await query('SELECT * FROM personnel ORDER BY id DESC');
    res.status(200).json(personnel);
});

const createPersonnel = asyncHandler(async (req, res) => {
    const data = validatePersonnel(req.body || {});
    const result = await query(
        'INSERT INTO personnel (nom, fonction, email, actif) VALUES (?, ?, ?, ?)',
        [data.nom, data.fonction, data.email, data.actif],
    );

    res.status(201).json({ message: 'Membre du personnel ajouté', id: result.insertId });
});

const updatePersonnel = asyncHandler(async (req, res) => {
    const data = validatePersonnel(req.body || {});
    const result = await query(
        'UPDATE personnel SET nom = ?, fonction = ?, email = ?, actif = ? WHERE id = ?',
        [data.nom, data.fonction, data.email, data.actif, req.params.id],
    );

    if (result.affectedRows === 0) {
        throw httpError(404, 'Membre du personnel introuvable');
    }

    res.status(200).json({ message: 'Membre du personnel modifié' });
});

const deletePersonnel = asyncHandler(async (req, res) => {
    const result = await query('DELETE FROM personnel WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
        throw httpError(404, 'Membre du personnel introuvable');
    }

    res.status(200).json({ message: 'Membre du personnel supprimé' });
});

module.exports = { getPersonnel, createPersonnel, updatePersonnel, deletePersonnel };
