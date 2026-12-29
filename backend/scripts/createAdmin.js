require('dotenv').config();

const { query } = require('../utils/query');
const { hashPassword } = require('../utils/password');

const createAdmin = async () => {
    const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NOM } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_NOM) {
        throw new Error(
            'Renseigne ADMIN_NOM, ADMIN_EMAIL et ADMIN_PASSWORD dans le environnement local',
        );
    }

    if (ADMIN_PASSWORD.length < 8 || ADMIN_PASSWORD.length > 128) {
        throw new Error('ADMIN_PASSWORD doit contenir entre 8 et 128 caractères');
    }

    const passwordHash = await hashPassword(ADMIN_PASSWORD);
    const result = await query(
        'INSERT INTO users (nom, email, password_hash, role) VALUES (?, ?, ?, ?)',
        [ADMIN_NOM, ADMIN_EMAIL.toLowerCase(), passwordHash, 'admin'],
    );

    await query('INSERT INTO clients (user_id) VALUES (?)', [result.insertId]);
    console.log(`Administrateur créé avec l’ID ${result.insertId}`);
};

createAdmin()
    .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(() => {
        const db = require('../db');
        db.end();
    });
