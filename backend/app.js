const express = require('express');
const path = require('path');
const chambresRoutes = require('./routes/chambres');
const reservationsRoutes = require('./routes/reservations');
const authRoutes = require('./routes/auth');
const clientsRoutes = require('./routes/clients');
const personnelRoutes = require('./routes/personnel');
const restaurantRoutes = require('./routes/restaurant');
const paymentsRoutes = require('./routes/payments');
const uploadsRoutes = require('./routes/uploads');
const logger = require('./middlewares/logger');
const maintenance = require('./middlewares/maintenance');
const errorHandler = require('./middlewares/errorHandler');
const cors = require('cors');

const app = express();
const PORT = 3000;
const allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
];

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');

    if (process.env.NODE_ENV === 'production') {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    next();
});

app.use(express.json());
app.use(logger);
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));

app.use((req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        const origin = req.headers.origin;
        if (origin && !allowedOrigins.includes(origin)) {
            return res.status(403).json({ message: 'Origine non autorisée' });
        }
    }

    next();
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(authRoutes);
app.use(uploadsRoutes);
app.use(clientsRoutes);
app.use(personnelRoutes);
app.use(restaurantRoutes);
app.use(paymentsRoutes);
app.use(chambresRoutes);

// app.use('/api/reservations', maintenance);
app.use(reservationsRoutes);

// Gestion des routes inexistantes
app.use((req, res, next) => {

    const error = new Error(`Route introuvable : ${req.path}`);
    error.statusCode = 404;

    next(error);

});

// Middleware de gestion des erreurs
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
