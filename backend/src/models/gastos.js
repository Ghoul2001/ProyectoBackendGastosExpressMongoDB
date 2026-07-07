const mongoose = require('mongoose');
const { Schema } = mongoose;

const GastosSchema = new Schema(
  {
    tipo: {
      type: String,
      required: true,
      trim: true
    },
    ruc: {
      type: String,
      trim: true,
      default: ''
    },
    empresa: {
      type: String,
      trim: true,
      default: ''
    },
    monto: {
      type: Number,
      required: true,
      min: 0
    },
    descripcion: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Gasto', GastosSchema);
