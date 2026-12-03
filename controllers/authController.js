
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// POST /auth/register - Registrar un nuevo usuario
const registrar = async (req,res) => {
    try {
        const { nombre, email, password } = req.body;

        // Validación de datos
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        // Verificar si el usuario ya existe
        const existente = await usuario.findOne({ email });
        if (existente) {
            return res.status(409).json({ mensaje: 'El correo electrónico ya está registrado' });
        }

        // Encriptar la contraseña
        const passwordEncriptada = await bcrypt.hash(password, 10);
        
          // Crear el nuevo usuario
           const nuevoUsuario = new Usuario({
            nombre,
            email,
            password: passwordEncriptada
        });
           
        //Respuesta sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado exitosamente',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar el usuario' });
    }
}

// POST /auth/login - Iniciar sesión
const login = async (req, res) => {
    try{
        const { email, password } = req.body;

        // validacion de email y contraseña 
        if (!email || !password) {
            // si falta alguno error 400
            return res.status(400).json({ mensaje: 'Email y password son obligatorios' });
        }

        // Buscar el usuario por email
        const usuario = await Usuario.findOne({ email: email.toLowerCase().trim() });
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        //mensaje si el password o email es incorrecto o no existe
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }
        
        const coincide = await bcrypt.compare(password, usuario.password);
        if (!coincide) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        // Generar token JWT
        const token = jwt.sign(
            { id: usuario._id, 
                nombre: usuario.nombre, 
                email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

    res.status(200).json({ 
        mensaje: 'Login exitoso', 
        token,
        usuario: {
            _id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email
        }
      })
     } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión' });
    }
}

module.exports = {
    registrar,
    login
}