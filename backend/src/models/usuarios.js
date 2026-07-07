const mongoose = require('mongoose');
const { Schema } = mongoose;

const UsuariosSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    cedula: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      trim: true
    },
    periodo: {
      type: Number,
      required: true
    },
    gastos: {
      type: Array,
      default: []
    },
    ingresos: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Usuario', UsuariosSchema);
