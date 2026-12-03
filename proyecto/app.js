
require('dotenv').config()

const mongoose = require('mongoose')
const express = require('express')
const app = express()
const Producto = require('../models/producto')

app.use(express.json())

// Conexión a la base de datos
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('Conexión a la base de datos establecida')
})
.catch((error) => {
    console.error('Error al conectar a la base de datos:', error)
})


//Rutas 
app.use('/auth', require('../routes/authRoutes'))
app.use('/productos', require('../routes/productoRoutes'))


// servidor
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
