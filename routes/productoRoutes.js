const express = require('express');
const router = express.Router();
const verificarToken = require('../middlewares/auth');

const { 
    listarProducto,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

//Publicas 
router.get('/', listarProducto);
router.get('/:id', obtenerProducto);


//Privadas
router.post('/', verificarToken, crearProducto);
router.put('/:id', verificarToken, actualizarProducto);
router.delete('/:id', verificarToken, eliminarProducto);

module.exports = router;