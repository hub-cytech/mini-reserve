require('dotenv').config();

const mysql = require('mysql2');

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

module.exports = db;

db.connect((error) => {
    if (error) {
        console.error('Erreur de connexion :', error.message);
        return;
    }

    console.log('Connexion MySQL réussie !');
});