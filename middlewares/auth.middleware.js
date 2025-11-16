import jwt from "jsonwebtoken";
import UsuariosService from "../services/usuarios.service.js";

export const verifyToken = async (req, res, next) => {
    try {
        // 1. Verify if there's a token in the authorization headers
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Token no proporcionado" });
        }

        // 2. Verify that the token is in the correct format (Bearer <token>)
        const parts = authHeader.split(" ");
        if (parts.length !== 2 || parts[0] !== "Bearer") {
            return res.status(401).json({ message: "Formato de token inválido" });
        }

        const token = parts[1];

        // 3. Verify that the token is valid
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Verify that it has a user id when decoded
        if (!decoded.id) {
            return res.status(401).json({ message: "Token inválido" });
        }

        // Store user id in request for use in controllers
        req.user = { id: decoded.id };

        next();
    } catch (error) {
        // If any error occurs in this process, return 401 (Unauthorized)
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expirado" });
        }
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({ message: "Token inválido" });
        }
        return res.status(401).json({ message: "Error de autenticación" });
    }
};

export const verifyAdmin = async (req, res, next) => {
    try {
        // 1. Verify that the user id in the request is an administrator
        const userId = req.user.id;
        const usuario = await UsuariosService.getUsuarioById(userId);

        if (!usuario) {
            return res.status(403).json({ message: "Usuario no encontrado" });
        }

        if (!usuario.admin) {
            // 2. If not, return 403 (Forbidden)
            return res.status(403).json({ message: "Acceso denegado. Se requiere permisos de administrador" });
        }

        // Store full user object in request
        req.user = usuario;

        next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
