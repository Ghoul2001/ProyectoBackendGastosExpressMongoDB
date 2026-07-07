const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();
require('./src/database');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_URL = process.env.PUBLIC_URL || `http://localhost:${PORT}`;

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas principales del proyecto
app.use(require('./src/routes/server.routes'));

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    estado: 404,
    mensaje: 'No se encontró la ruta solicitada',
    ruta: req.originalUrl
  });
});

// Importante para AWS EC2: 0.0.0.0 permite acceso externo por IP/DNS público.
app.listen(PORT, '0.0.0.0', () => {
  console.log('BD: revise el mensaje de conexión de MongoDB arriba.');
  console.log('Servidor está corriendo en el puerto ' + PORT);
  console.log('Abrir local: http://localhost:' + PORT + '/misitio');
  console.log('Abrir local API: http://localhost:' + PORT + '/api');
  console.log('Abrir público: ' + PUBLIC_URL + '/misitio');
  console.log('Abrir público API: ' + PUBLIC_URL + '/api');
});
