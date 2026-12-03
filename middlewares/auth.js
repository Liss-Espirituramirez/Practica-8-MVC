const jwt = require('jsonwebtoken');

//verificar si un token es valido

const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Agregar formato barear token
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token no proporcionado o formato inválido' })
    }

    // Extraer el token del encabezado
    const token = encabezado.split(' ')[1]  
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = decoded
        next()
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token inválido' })
    }
}

module.exports = verificarToken
