
// Controlador para obtener todos los productos
const producto = require('../models/producto');


// GET /productos - listar todos
const listarProducto = async (req, res) => {
    try {
        const productos = await producto.find();
           res.json(productos)
       } catch (error) {
           res.status(500).json({ mensaje: 'Error al obtener los productos' })
       }
    }

// GET /productos obtener por id
const obtenerProducto = async (req, res) => {
      
    try {
       
        const producto = await Producto.findById(req.params.id)
    
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
    
            res.json(producto)
        } catch (error) {
            res.status(400).json({ mensaje: 'Id inválido' })
        }
    }


//POST /productos - Crear nuevo producto
const crearProducto = async (req, res) => {

    try {
        const { nombre, descripcion, precio } = req.body
       
        
        // validación de datos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }
             const precioNumero = parseFloat(precio)

          // El precio debe ser mayor que 0
          if (isNaN(precioNumero) || precioNumero <= 0) {
              return res.status(400).json({
                mensaje: 'El precio debe ser un número mayor que 0'
        })
    }
    const nuevoProducto = await Producto.create({
             nombre,
             descripcion,
             precio: precioNumero
        })
    
        res .status(201).json(nuevoProducto)
        }catch (error) {
            res.status(400).json({ mensaje: 'No se pudo crear el producto' })
        }
    
    }
    
    //Actualizar producto 
    const actualizarProducto = async (req, res) => {
        try {
            const { nombre, descripcion, precio} = req.body
        
            // Validacion de los campos
            if (!nombre || !descripcion || precio === undefined || precio === '') {
                return res.status(400).json({
                    mensaje: 'Todos los campos son obligatorios'
                })
            }
        
            const PrecioNumero = parseFloat(precio)
        
            //El precio debe ser mayor que 0
            if (isNaN(PrecioNumero) || PrecioNumero <= 0) {
                return res.status(400).json({
                    mensaje: 'El precio debe ser un número mayor que 0'
                })
            }
        
            // Reemplazar datos con el mismo id
            const productoActualizado = await Producto.findByIdAndUpdate(
                req.params.id,
                {
                    nombre,
                    descripcion,
                    precio: PrecioNumero
                },
                { new: true, runValidators: true }
            )
        
            if (!productoActualizado) {
                return res.status(404).json({ mensaje: 'Producto no encontrado' })
            }
        
            res.status(200).json(productoActualizado)
            } catch (error) {
                res.status(400).json({ mensaje: 'Id inválido' })
           }   
        
        }
   
        // Eliminar producto
        const eliminarProducto = async (req,res) => {
            try {
                    const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
                    if (!productoEliminado) {
                        return res.status(404).json({ mensaje: 'Producto no encontrado' })
                    }
                    res.status(200).json({
                        mensaje: 'Producto eliminado',
                        producto: productoEliminado
                    })
                } catch (error) {
                    res.status(400).json({ mensaje: 'Error al eliminar el producto' })
                }
            }
        
module.exports = {
    listarProducto,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}

