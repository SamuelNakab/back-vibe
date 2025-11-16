import UsuariosService from "../services/usuarios.service.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        // 1. Verify that the request body has the usuario field
        if (!req.body.usuario) {
            return res.status(400).json({ message: "Se necesita un usuario" });
        }

        const { nombre, apellido, email, password } = req.body.usuario;

        // 2. Verify that the usuario field has all required fields
        if (!nombre || !apellido || !email || !password) {
            return res
                .status(400)
                .json({ message: "Faltan campos requeridos" });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Email inválido" });
        }

        // Validate password length
        if (password.length < 6) {
            return res
                .status(400)
                .json({ message: "La contraseña debe tener al menos 6 caracteres" });
        }

        // 3. Verify that a user with the same email doesn't exist
        const existingUser = await UsuariosService.getUsuarioByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "El email ya está registrado" });
        }

        // 5. Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Save the user in the database
        await UsuariosService.createUsuario({
            nombre,
            apellido,
            email,
            password: hashedPassword,
        });

        // 7. Return success message
        return res
            .status(201)
            .json({ message: "Usuario creado correctamente" });
    } catch (error) {
        // 8. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const login = async (req, res) => {
    try {
        // 1. Verify that the request body has email and password fields
        const { email, password } = req.body;

        if (!email || !password) {
            return res
                .status(400)
                .json({ message: "Se necesita email y contraseña" });
        }

        // 2. Find a user with the received email
        const usuario = await UsuariosService.getUsuarioByEmail(email);

        // 3. Verify that the user exists
        if (!usuario) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // 4. Verify that the received password is correct
        const isPasswordValid = await bcrypt.compare(password, usuario.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // 6. Create a token with the user id and sign it with the secret key
        const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        // 7. Return json with user and token
        return res.status(200).json({
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email,
                admin: usuario.admin,
            },
        });
    } catch (error) {
        // 8. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

export default { register, login };
