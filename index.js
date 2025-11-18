import express from "express";
import PlatosRouter from "./routes/platos.router.js";
import AuthRouter from "./routes/auth.router.js";
import PedidosRouter from "./routes/pedidos.router.js";
import cors from "cors";
import "dotenv/config";
import { sequelize } from "./db.js";
import { Usuario } from "./models/usuarios.model.js";
import { Pedido } from "./models/pedidos.model.js";
import { Plato } from "./models/platos.model.js";
import { PlatosXPedidos } from "./models/platosxpedidos.model.js";

// Set up model associations
// Usuario → hasMany(Pedido)
Usuario.hasMany(Pedido, { foreignKey: "id_usuario", as: "pedidos" });

// Pedido → belongsTo(Usuario)
Pedido.belongsTo(Usuario, { foreignKey: "id_usuario", as: "usuario" });

// Pedido → belongsToMany(Plato) through PlatosXPedidos
Pedido.belongsToMany(Plato, {
    through: PlatosXPedidos,
    foreignKey: "id_pedido",
    otherKey: "id_plato",
    as: "platos",
});

// Plato → belongsToMany(Pedido) through PlatosXPedidos
Plato.belongsToMany(Pedido, {
    through: PlatosXPedidos,
    foreignKey: "id_plato",
    otherKey: "id_pedido",
    as: "pedidos",
});

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (_, res) => res.send("Burger & Co API is running..."));

app.use("/platos", PlatosRouter);
app.use("/auth", AuthRouter);
app.use("/pedidos", PedidosRouter);

// Sync database models
const startServer = async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log("Database models synchronized successfully.");
        app.listen(process.env.PORT || 9000, () =>
            console.log(`Server is running on port ${process.env.PORT || 9000}`)
        );
    } catch (error) {
        console.error("Error starting server:", error);
    }
};

startServer();
