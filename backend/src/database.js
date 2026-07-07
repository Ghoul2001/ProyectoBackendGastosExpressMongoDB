const mongoose = require('mongoose');

const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gastos';

mongoose
  .connect(URI)
  .then(() => console.log('BD conectada correctamente a MongoDB'))
  .catch((error) => {
    console.error('Error al conectar con MongoDB:', error.message);
    console.error('Verifique que MongoDB esté iniciado o configure MONGODB_URI en el archivo .env');
  });

module.exports = mongoose;
