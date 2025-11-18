import { Pedido } from "../models/pedidos.model.js";
import { PlatosXPedidos } from "../models/platosxpedidos.model.js";
import { Plato } from "../models/platos.model.js";
import { Usuario } from "../models/usuarios.model.js";

const getPlatosByPedido = async (idPedido) => {
    return await PlatosXPedidos.findAll({
        where: { id_pedido: idPedido },
        include: [{ model: Plato }],
    });
};

const getPedidos = async () => {
    return await Pedido.findAll({
        include: [
            { model: Usuario, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] },
            {
                model: Plato,
                as: "platos",
                through: { attributes: ["cantidad"] },
            },
        ],
    });
};

const getPedidoById = async (id) => {
    return await Pedido.findByPk(id, {
        include: [
            { model: Usuario, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] },
            {
                model: Plato,
                as: "platos",
                through: { attributes: ["cantidad"] },
            },
        ],
    });
};

const getPedidosByUser = async (idUsuario) => {
    return await Pedido.findAll({
        where: { id_usuario: idUsuario },
        include: [
            {
                model: Plato,
                as: "platos",
                through: { 
                    attributes: ["cantidad"],
                    model: PlatosXPedidos,
                },
            },
        ],
        order: [['fecha', 'DESC']],
    });
};

const createPedido = async (idUsuario, platos) => {
    // Validate that all dishes exist
    for (const plato of platos) {
        const dish = await Plato.findByPk(plato.id);
        if (!dish) {
            throw new Error(`Plato con id ${plato.id} no encontrado`);
        }
    }

    // Create the order
    const pedido = await Pedido.create({
        id_usuario: idUsuario,
        fecha: new Date(),
        estado: "pendiente",
    });

    // Add dishes to the order
    for (const plato of platos) {
        await PlatosXPedidos.create({
            id_pedido: pedido.id,
            id_plato: plato.id,
            cantidad: plato.cantidad,
        });
    }

    return pedido;
};

const updatePedido = async (id, estado) => {
    const pedido = await Pedido.findByPk(id);
    if (!pedido) {
        throw new Error("Pedido no encontrado");
    }
    pedido.estado = estado;
    await pedido.save();
    return pedido;
};

const deletePedido = async (id) => {
    const pedido = await Pedido.findByPk(id);
    if (!pedido) {
        throw new Error("Pedido no encontrado");
    }

    // Delete associated PlatosXPedidos first
    await PlatosXPedidos.destroy({ where: { id_pedido: id } });

    // Delete the order
    await pedido.destroy();
};

export default {
    getPlatosByPedido,
    getPedidos,
    getPedidoById,
    getPedidosByUser,
    createPedido,
    updatePedido,
    deletePedido,
};
