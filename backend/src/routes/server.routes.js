const express = require('express');
const router = express.Router();
const gasto = require('../controllers/gastos.controllers');
const usuario = require('../controllers/usuarios.controllers');

const renderHome = (basePath) => `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Backend Gastos</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      background: linear-gradient(135deg, #0f172a, #1e293b, #334155);
      color: #ffffff;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 30px;
    }
    .container {
      width: 100%;
      max-width: 980px;
      background: rgba(255, 255, 255, 0.10);
      padding: 40px;
      border-radius: 24px;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(10px);
      text-align: center;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    h1 {
      font-size: 42px;
      margin: 0 0 10px;
      color: #38bdf8;
    }
    .subtitle {
      font-size: 18px;
      margin-bottom: 25px;
      color: #e2e8f0;
    }
    .status {
      display: inline-block;
      background: #16a34a;
      color: white;
      padding: 10px 22px;
      border-radius: 30px;
      margin-bottom: 25px;
      font-weight: bold;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 18px;
      margin-top: 25px;
    }
    .card {
      background: rgba(255, 255, 255, 0.14);
      padding: 22px;
      border-radius: 16px;
      transition: 0.3s;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    .card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.23);
    }
    .card h3 {
      margin-top: 0;
      color: #7dd3fc;
    }
    .card p {
      color: #e5e7eb;
      font-size: 14px;
      min-height: 45px;
    }
    a {
      display: inline-block;
      margin-top: 10px;
      text-decoration: none;
      background: #0284c7;
      color: white;
      padding: 10px 16px;
      border-radius: 8px;
      font-weight: bold;
    }
    a:hover { background: #0369a1; }
    code {
      background: rgba(0,0,0,.25);
      padding: 4px 8px;
      border-radius: 6px;
      color: #bae6fd;
    }
    footer {
      margin-top: 35px;
      font-size: 14px;
      color: #cbd5e1;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Backend de Cálculo de Gastos</h1>
    <p class="subtitle">Servidor Express.js conectado a MongoDB usando arquitectura MVC</p>
    <div class="status">Servidor activo en el puerto 3000</div>
    <p>Ruta base actual: <code>${basePath}</code></p>
    <div class="cards">
      <div class="card">
        <h3>Acerca del sitio</h3>
        <p>Información general del backend y de la práctica.</p>
        <a href="${basePath}/about">Abrir</a>
      </div>
      <div class="card">
        <h3>Contactos</h3>
        <p>Ruta informativa para evidenciar endpoint de contacto.</p>
        <a href="${basePath}/contactos">Abrir</a>
      </div>
      <div class="card">
        <h3>Estado</h3>
        <p>Comprueba si el servidor está funcionando correctamente.</p>
        <a href="${basePath}/health">Abrir</a>
      </div>
      <div class="card">
        <h3>Gastos</h3>
        <p>Consulta los gastos registrados en MongoDB.</p>
        <a href="${basePath}/gastos">Abrir</a>
      </div>
      <div class="card">
        <h3>Usuarios</h3>
        <p>Consulta los usuarios registrados en MongoDB.</p>
        <a href="${basePath}/usuarios">Abrir</a>
      </div>
      <div class="card">
        <h3>API alternativa</h3>
        <p>El proyecto también funciona con la ruta base <code>/api</code>.</p>
        <a href="/api">Abrir API</a>
      </div>
    </div>
    <footer>Proyecto de Programación y Plataformas Web - Express.js + MongoDB + AWS EC2</footer>
  </div>
</body>
</html>`;

const aboutHtml = (basePath) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Acerca del sitio</title></head>
<body style="font-family: Arial; padding: 35px;">
  <h1>Acerca del sitio</h1>
  <p>Aplicación backend desarrollada con Express.js, MongoDB y Mongoose.</p>
  <p>Permite registrar, consultar, actualizar y eliminar gastos y usuarios.</p>
  <a href="${basePath}">Volver al inicio</a>
</body>
</html>`;

const contactosHtml = (basePath) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Contactos</title></head>
<body style="font-family: Arial; padding: 35px;">
  <h1>Contactos del Backend</h1>
  <p>Proyecto académico de cálculo de gastos.</p>
  <p>Correo de prueba: sistemas@backend.com</p>
  <a href="${basePath}">Volver al inicio</a>
</body>
</html>`;

function registerBaseRoutes(basePath) {
  router.get(basePath, (req, res) => res.send(renderHome(basePath)));
  router.get(`${basePath}/about`, (req, res) => res.send(aboutHtml(basePath)));
  router.get(`${basePath}/contactos`, (req, res) => res.send(contactosHtml(basePath)));
  router.get(`${basePath}/health`, (req, res) => {
    res.json({
      estado: 'OK',
      mensaje: 'Servidor funcionando correctamente',
      puerto: process.env.PORT || 3000,
      baseDatos: 'MongoDB',
      arquitectura: 'MVC'
    });
  });

  router.get(`${basePath}/gastos`, gasto.getGastos);
  router.post(`${basePath}/gastos`, gasto.addGasto);
  router.get(`${basePath}/gastos/tipo/:tipo`, gasto.getGastosPorTipo);
  router.get(`${basePath}/gastos/:id`, gasto.getGasto);
  router.put(`${basePath}/gastos/:id`, gasto.editGasto);
  router.delete(`${basePath}/gastos/:id`, gasto.deleteGasto);

  router.get(`${basePath}/usuarios`, usuario.getUsuarios);
  router.post(`${basePath}/usuarios`, usuario.addUsuario);
  router.get(`${basePath}/usuarios/:id`, usuario.getUsuario);
  router.put(`${basePath}/usuarios/:id`, usuario.editUsuario);
  router.delete(`${basePath}/usuarios/:id`, usuario.deleteUsuario);
}

registerBaseRoutes('/misitio');
registerBaseRoutes('/api');

module.exports = router;
