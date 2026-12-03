const mongoose = require('mongoose');

// Definición del esquema de Producto
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, validate: {
    validator: (valor) => valor > 0,
        message: 'El precio debe ser mayor que 0'
    }}
});

//exportación del modelo Producto para usarlo en app.js
module.exports  = mongoose.model('Producto', productoSchema);