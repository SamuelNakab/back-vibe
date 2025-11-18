import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.js";

export class Pedido extends Model {}

Pedido.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_usuario: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "usuarios",
                key: "id",
            },
        },
        fecha: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        estado: {
            type: DataTypes.STRING,
            defaultValue: "pendiente",
            validate: {
                isIn: [["pendiente", "aceptado", "rechazado", "en camino", "entregado"]],
            },
        },
    },
    {
        sequelize,
        modelName: "pedidos",
        timestamps: false,
    }
);

