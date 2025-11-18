import PedidosService from "../services/pedidos.service.js";

const getPedidos = async (req, res) => {
    try {
        // 1. Use the pedidos service to get all orders
        const pedidos = await PedidosService.getPedidos();
        // 2. Return json with orders
        return res.status(200).json(pedidos);
    } catch (error) {
        // 3. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const getPedidosByUser = async (req, res) => {
    try {
        const userId = req.user.id;
        // 1. Use the pedidos service to get user orders
        const pedidos = await PedidosService.getPedidosByUser(userId);
        // 2. If user has no orders, return empty list
        // 3. If user has orders, return json with orders
        return res.status(200).json(pedidos);
    } catch (error) {
        // 4. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const getPedidoById = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, return json with order
        return res.status(200).json(pedido);
    } catch (error) {
        // 4. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const createPedido = async (req, res) => {
    try {
        // 1. Verify that the request body has the platos field
        if (!req.body.platos) {
            return res.status(400).json({ message: "Se necesita un array de platos" });
        }

        const { platos } = req.body;

        // 2. Verify that platos is an array
        if (!Array.isArray(platos)) {
            return res.status(400).json({ message: "Platos debe ser un array" });
        }

        // 3. Verify that the platos array has at least one product
        if (platos.length === 0) {
            return res
                .status(400)
                .json({ message: "Debe haber al menos un plato en el pedido" });
        }

        // 4. Verify that all products have an id and cantidad
        for (const plato of platos) {
            if (!plato.id || !plato.cantidad) {
                return res
                    .status(400)
                    .json({ message: "Cada plato debe tener id y cantidad" });
            }
            if (typeof plato.cantidad !== "number" || plato.cantidad < 1) {
                return res
                    .status(400)
                    .json({ message: "La cantidad debe ser un número mayor a 0" });
            }
        }

        const userId = req.user.id;

        // 6. Create an order with the received products and user id
        await PedidosService.createPedido(userId, platos);

        // 7. Return success message
        return res.status(201).json({ message: "Pedido creado correctamente" });
    } catch (error) {
        // 8. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const aceptarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, verify that order is in "pendiente" state
        if (pedido.estado !== "pendiente") {
            return res
                .status(400)
                .json({ message: "El pedido no está en estado pendiente" });
        }
        // 5. If order is in "pendiente" state, update order state to "aceptado"
        await PedidosService.updatePedido(id, "aceptado");
        // 6. Return success message
        return res.status(200).json({ message: "Pedido aceptado correctamente" });
    } catch (error) {
        // 7. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const rechazarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, verify that order is in "pendiente" state
        if (pedido.estado !== "pendiente") {
            return res
                .status(400)
                .json({ message: "El pedido no está en estado pendiente" });
        }
        // 4. If order is in "pendiente" state, update order state to "rechazado"
        await PedidosService.updatePedido(id, "rechazado");
        // 5. Return success message
        return res.status(200).json({ message: "Pedido rechazado correctamente" });
    } catch (error) {
        // 6. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const comenzarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, verify that order is in "aceptado" state
        if (pedido.estado !== "aceptado") {
            return res
                .status(400)
                .json({ message: "El pedido no está en estado aceptado" });
        }
        // 5. If order is in "aceptado" state, update order state to "en camino"
        await PedidosService.updatePedido(id, "en camino");
        // 6. Return success message
        return res.status(200).json({ message: "Pedido comenzado correctamente" });
    } catch (error) {
        // 7. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const entregarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, verify that order is in "en camino" state
        if (pedido.estado !== "en camino") {
            return res
                .status(400)
                .json({ message: "El pedido no está en estado en camino" });
        }
        // 5. If order is in "en camino" state, update order state to "entregado"
        await PedidosService.updatePedido(id, "entregado");
        // 6. Return success message
        return res.status(200).json({ message: "Pedido entregado correctamente" });
    } catch (error) {
        // 7. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

const deletePedido = async (req, res) => {
    try {
        const { id } = req.params;
        // 1. Use the pedidos service to get order by id
        const pedido = await PedidosService.getPedidoById(id);
        // 2. If order doesn't exist, return error message
        if (!pedido) {
            return res.status(404).json({ message: "Pedido no encontrado" });
        }
        // 3. If order exists, delete the order
        await PedidosService.deletePedido(id);
        // 4. Return success message
        return res.status(200).json({ message: "Pedido eliminado correctamente" });
    } catch (error) {
        // 5. Return error message if something failed
        return res.status(500).json({ message: error.message });
    }
};

export default {
    getPedidos,
    getPedidosByUser,
    getPedidoById,
    createPedido,
    aceptarPedido,
    rechazarPedido,
    comenzarPedido,
    entregarPedido,
    deletePedido,
};
