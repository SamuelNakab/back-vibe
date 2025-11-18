import Router from "express";
import PedidosController from "../controllers/pedidos.controller.js";
import { verifyAdmin, verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// IMPORTANT: The /usuario route must come before /:id
// Otherwise, Express will interpret "usuario" as an id

// Authenticated user routes (must come before /:id routes)
router.get("/usuario", verifyToken, PedidosController.getPedidosByUser);
router.post("/", verifyToken, PedidosController.createPedido);

// Admin routes
router.get("/", verifyToken, verifyAdmin, PedidosController.getPedidos);
router.get("/:id", verifyToken, verifyAdmin, PedidosController.getPedidoById);
router.put("/:id/aceptar", verifyToken, verifyAdmin, PedidosController.aceptarPedido);
router.put("/:id/rechazar", verifyToken, verifyAdmin, PedidosController.rechazarPedido);
router.put("/:id/comenzar", verifyToken, verifyAdmin, PedidosController.comenzarPedido);
router.put("/:id/entregar", verifyToken, verifyAdmin, PedidosController.entregarPedido);
router.delete("/:id", verifyToken, verifyAdmin, PedidosController.deletePedido);

export default router;
