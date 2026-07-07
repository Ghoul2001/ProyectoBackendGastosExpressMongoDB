const Usuario = require('../models/usuarios');

const usuariosControllers = {};

usuariosControllers.getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find().sort({ createdAt: -1 });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar usuarios', error: error.message });
  }
};

usuariosControllers.getUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({ mensaje: 'No se encontró el usuario con ese ID' });
    }

    res.json(usuario);
  } catch (error) {
    res.status(400).json({ mensaje: 'ID inválido o error al consultar usuario', error: error.message });
  }
};

usuariosControllers.addUsuario = async (req, res) => {
  try {
    const usuario = new Usuario({
      nombre: req.body.nombre,
      cedula: req.body.cedula,
      email: req.body.email,
      periodo: req.body.periodo,
      gastos: req.body.gastos,
      ingresos: req.body.ingresos
    });

    await usuario.save();

    res.status(201).json({
      status: 'Usuario guardado',
      usuario
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al guardar usuario', error: error.message });
  }
};

usuariosControllers.editUsuario = async (req, res) => {
  try {
    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ mensaje: 'No se encontró el usuario para actualizar' });
    }

    res.json({
      status: 'Usuario actualizado',
      usuario: usuarioActualizado
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar usuario', error: error.message });
  }
};

usuariosControllers.deleteUsuario = async (req, res) => {
  try {
    const usuarioEliminado = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuarioEliminado) {
      return res.status(404).json({ mensaje: 'No se encontró el usuario para eliminar' });
    }

    res.json({
      status: 'Usuario eliminado',
      usuario: usuarioEliminado
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al eliminar usuario', error: error.message });
  }
};

module.exports = usuariosControllers;
