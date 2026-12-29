const { query } = require('../utils/query');
const { asyncHandler, httpError } = require('../utils/http');
const { normalizeImageUrl } = require('../utils/images');

const validateItem = (body) => {
    const { nom, description, prix, disponible, image_url } = body;

    if (typeof nom !== 'string' || nom.trim() === '') {
        throw httpError(400, 'Le nom du plat est obligatoire');
    }

    if (typeof prix !== 'number' || !Number.isFinite(prix) || prix <= 0) {
        throw httpError(400, 'Le prix doit être un nombre supérieur à zéro');
    }

    const imageUrl = normalizeImageUrl(image_url);
    if (imageUrl === undefined) {
        throw httpError(400, 'URL image invalide');
    }

    return {
        nom: nom.trim(),
        description: description || null,
        prix,
        disponible: disponible === undefined ? true : Boolean(disponible),
        image_url: imageUrl,
    };
};

const getRestaurantItems = asyncHandler(async (req, res) => {
    const items = await query('SELECT * FROM restaurant_items ORDER BY id DESC');
    res.status(200).json(items);
});

const createRestaurantItem = asyncHandler(async (req, res) => {
    const data = validateItem(req.body || {});
    const result = await query(
        'INSERT INTO restaurant_items (nom, description, prix, disponible, image_url) VALUES (?, ?, ?, ?, ?)',
        [data.nom, data.description, data.prix, data.disponible, data.image_url],
    );

    res.status(201).json({ message: 'Plat ajouté au restaurant', id: result.insertId });
});

const updateRestaurantItem = asyncHandler(async (req, res) => {
    const data = validateItem(req.body || {});
    const result = await query(
        'UPDATE restaurant_items SET nom = ?, description = ?, prix = ?, disponible = ?, image_url = ? WHERE id = ?',
        [data.nom, data.description, data.prix, data.disponible, data.image_url, req.params.id],
    );

    if (result.affectedRows === 0) {
        throw httpError(404, 'Plat introuvable');
    }

    res.status(200).json({ message: 'Plat modifié avec succès' });
});

const deleteRestaurantItem = asyncHandler(async (req, res) => {
    const result = await query('DELETE FROM restaurant_items WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
        throw httpError(404, 'Plat introuvable');
    }

    res.status(200).json({ message: 'Plat supprimé avec succès' });
});

module.exports = {
    getRestaurantItems,
    createRestaurantItem,
    updateRestaurantItem,
    deleteRestaurantItem,
};
