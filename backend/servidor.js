const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();
require('./src/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(require('./src/routes/server.routes'));

app.use((req, res) => {
  res.status(404).json({
    estado: 404,
    mensaje: 'No se encontró la ruta solicitada',
    ruta: req.originalUrl
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('Servidor está corriendo en el puerto ' + PORT);
  console.log('Abrir local: http://localhost:' + PORT + '/misitio');
  console.log('Abrir API: http://localhost:' + PORT + '/api');
});
