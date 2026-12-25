const express = require('express');
const chambresRoutes = require('./routes/chambres');
const reservationsRoutes = require('./routes/reservations');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(chambresRoutes);
app.use(reservationsRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});