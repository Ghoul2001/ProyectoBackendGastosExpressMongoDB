const Gasto = require('../models/gastos');

const gastosControllers = {};

gastosControllers.getGastos = async (req, res) => {
  try {
    const gastos = await Gasto.find().sort({ createdAt: -1 });
    res.json(gastos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar gastos', error: error.message });
  }
};

gastosControllers.getGasto = async (req, res) => {
  try {
    const gasto = await Gasto.findById(req.params.id);

    if (!gasto) {
      return res.status(404).json({ mensaje: 'No se encontró el gasto con ese ID' });
    }

    res.json(gasto);
  } catch (error) {
    res.status(400).json({ mensaje: 'ID inválido o error al consultar gasto', error: error.message });
  }
};

gastosControllers.getGastosPorTipo = async (req, res) => {
  try {
    const tipo = req.params.tipo;
    const gastos = await Gasto.find({ tipo: new RegExp('^' + tipo + '$', 'i') }).sort({ createdAt: -1 });
    res.json(gastos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar gastos por tipo', error: error.message });
  }
};

gastosControllers.addGasto = async (req, res) => {
  try {
    const gasto = new Gasto({
      tipo: req.body.tipo,
      ruc: req.body.ruc,
      empresa: req.body.empresa,
      monto: req.body.monto,
      descripcion: req.body.descripcion
    });

    await gasto.save();

    res.status(201).json({
      status: 'Gasto guardado',
      gasto
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al guardar gasto', error: error.message });
  }
};

gastosControllers.editGasto = async (req, res) => {
  try {
    const { id } = req.params;
    const gastoActualizado = await Gasto.findByIdAndUpdate(
      id,
      {
        $set: {
          tipo: req.body.tipo,
          ruc: req.body.ruc,
          empresa: req.body.empresa,
          monto: req.body.monto,
          descripcion: req.body.descripcion
        }
      },
      { new: true, runValidators: true }
    );

    if (!gastoActualizado) {
      return res.status(404).json({ mensaje: 'No se encontró el gasto para actualizar' });
    }

    res.json({
      status: 'Gasto actualizado',
      gasto: gastoActualizado
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar gasto', error: error.message });
  }
};

gastosControllers.deleteGasto = async (req, res) => {
  try {
    const gastoEliminado = await Gasto.findByIdAndDelete(req.params.id);

    if (!gastoEliminado) {
      return res.status(404).json({ mensaje: 'No se encontró el gasto para eliminar' });
    }

    res.json({
      status: 'Gasto eliminado',
      gasto: gastoEliminado
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al eliminar gasto', error: error.message });
  }
};

module.exports = gastosControllers;
