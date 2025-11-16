import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.js";

export class PlatosXPedidos extends Model {}

PlatosXPedidos.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_pedido: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "pedidos",
                key: "id",
            },
        },
        id_plato: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "platos",
                key: "id",
            },
        },
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        },
    },
    {
        sequelize,
        modelName: "platosxpedidos",
        timestamps: false,
    }
);

