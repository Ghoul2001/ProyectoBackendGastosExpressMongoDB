/*
Use este archivo como guía para insertar datos desde MongoDB Compass o mongosh.
Base de datos: gastos
Colecciones: gastos, usuarios
*/

use('gastos');

db.gastos.insertMany([
  {
    tipo: 'Salud',
    ruc: '1714032789001',
    empresa: 'Fybeca',
    monto: 354,
    descripcion: 'Compra de medicinas'
  },
  {
    tipo: 'Educacion',
    ruc: '1798732564001',
    empresa: 'Universidad Politecnica Salesiana',
    monto: 3500,
    descripcion: 'Pago de matricula universitaria'
  },
  {
    tipo: 'Alimentacion',
    ruc: '1790012345001',
    empresa: 'Supermaxi',
    monto: 220,
    descripcion: 'Compra de alimentos'
  }
]);

db.usuarios.insertOne({
  nombre: 'Juan Perez',
  cedula: '1714032718',
  email: 'jperez@gmail.com',
  periodo: 2025,
  gastos: [
    { salud: 320 },
    { educacion: 1320 },
    { vivienda: 320 }
  ],
  ingresos: 25000
});
