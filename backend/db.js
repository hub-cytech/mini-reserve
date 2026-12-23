const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '***REMOVED***',
    database: 'mini_reserv'
});

module.exports = db;

db.connect((error) => {
    if (error) {
        console.error('Erreur de connexion :', error.message);
        return;
    }

    console.log('Connexion MySQL réussie !');
});