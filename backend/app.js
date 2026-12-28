const express = require('express');
const chambresRoutes = require('./routes/chambres');
const reservationsRoutes = require('./routes/reservations');
const logger = require('./middlewares/logger');
const maintenance = require('./middlewares/maintenance');
const errorHandler = require('./middlewares/errorHandler');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(chambresRoutes);

// app.use('/api/reservations', maintenance);
app.use(reservationsRoutes);

// Gestion des routes inexistantes
app.use((req, res, next) => {

    const error = new Error(`Route introuvable : ${req.originalUrl}`);
    error.statusCode = 404;

    next(error);

});

// Middleware de gestion des erreurs
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
