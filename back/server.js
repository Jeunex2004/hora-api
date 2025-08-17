const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
res.header('Access-Control-Allow-Origin', '*');
res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
next();
});

app.get('/api/time', (req, res) => {
const now = new Date();
const time = now.toLocaleTimeString('es-AR', {
hour12: false,
timeZone: 'America/Argentina/Buenos_Aires'
});
res.json({ time });
});

app.listen(port, () => {
console.log(`Servidor escuchando en http://localhost:${port}/api/time`);
});