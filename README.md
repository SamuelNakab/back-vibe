# 🍔 Burger & Co - Full Stack Application

Aplicación web completa para un restaurante de hamburguesas premium con backend en Node.js/Express y frontend en React.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [API Endpoints](#api-endpoints)
- [Base de Datos](#base-de-datos)
- [Datos de Ejemplo](#datos-de-ejemplo)

## ✨ Características

### Backend
- ✅ Autenticación JWT con bcrypt
- ✅ CRUD completo de platos
- ✅ Gestión de pedidos con estados
- ✅ Roles de usuario (admin/cliente)
- ✅ Validación de datos
- ✅ Manejo de errores

### Frontend
- ✅ Diseño premium y minimalista
- ✅ Modo oscuro/claro
- ✅ Animaciones con Framer Motion
- ✅ Carrito de compras (localStorage)
- ✅ Panel de administración
- ✅ Responsive design

## 🛠️ Tecnologías

### Backend
- **Node.js** + **Express**
- **PostgreSQL** (Neon - serverless)
- **Sequelize** ORM
- **JWT** para autenticación
- **bcryptjs** para hash de contraseñas

### Frontend
- **React** 19
- **Vite** como build tool
- **TailwindCSS** para estilos
- **Framer Motion** para animaciones
- **React Router** para navegación
- **Axios** para peticiones HTTP

## 📁 Estructura del Proyecto

```
tp5-burgertic-garcia-bournissen-nakab-schvarztman/
├── backend/                    # Backend (raíz del proyecto)
│   ├── controllers/           # Controladores
│   ├── models/                # Modelos Sequelize
│   ├── routes/                # Rutas Express
│   ├── services/              # Lógica de negocio
│   ├── middlewares/           # Middlewares (auth, etc.)
│   ├── db.js                  # Configuración Sequelize
│   ├── index.js               # Servidor Express
│   └── package.json
│
└── frontend/                  # Frontend React
    ├── src/
    │   ├── components/        # Componentes reutilizables
    │   ├── contexts/          # Context API (Auth, Cart, Theme)
    │   ├── pages/             # Páginas de la aplicación
    │   │   └── admin/         # Páginas de administración
    │   ├── services/          # Servicios API
    │   ├── App.jsx            # Componente principal
    │   └── main.jsx           # Entry point
    └── package.json
```

## 🚀 Instalación

### Prerrequisitos
- Node.js (v20 o superior)
- npm o yarn
- Cuenta en Neon (PostgreSQL serverless) o PostgreSQL local

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd tp5-burgertic-garcia-bournissen-nakab-schvarztman
```

### 2. Instalar dependencias del Backend

```bash
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd frontend
npm install
cd ..
```

## ⚙️ Configuración

### Backend - Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto (backend):

```env
# Database (Neon PostgreSQL)
DB_URL=postgresql://usuario:password@host/database?sslmode=require

# JWT Secret
JWT_SECRET=tu_clave_secreta_super_segura_aqui

# Server Port
PORT=9000
```

### Frontend - Variables de Entorno

Crear un archivo `.env` en la carpeta `frontend`:

```env
VITE_API_URL=http://localhost:9000
```

### Configurar Base de Datos Neon

1. Crear cuenta en [Neon](https://neon.tech)
2. Crear un nuevo proyecto
3. Copiar la connection string
4. Pegarla en `DB_URL` del archivo `.env`

## 🎯 Uso

### Iniciar el Backend

```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

El servidor estará disponible en `http://localhost:9000`

### Iniciar el Frontend

```bash
cd frontend
npm run dev
```

El frontend estará disponible en `http://localhost:5173` (o el puerto que Vite asigne)

## 📡 API Endpoints

### Autenticación

#### POST `/auth/register`
Registrar nuevo usuario

**Body:**
```json
{
  "usuario": {
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan@example.com",
    "password": "password123"
  }
}
```

**Response:**
```json
{
  "message": "Usuario creado correctamente"
}
```

#### POST `/auth/login`
Iniciar sesión

**Body:**
```json
{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "usuario": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan@example.com",
    "admin": false
  }
}
```

### Platos

#### GET `/platos`
Obtener todos los platos (Público)

#### GET `/platos/:id`
Obtener plato por ID (Público)

#### GET `/platos/tipo/:tipo`
Obtener platos por tipo (Público)
- Tipos: `principal`, `combo`, `postre`

#### POST `/platos`
Crear plato (Admin)
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "tipo": "principal",
  "nombre": "Burger Clásica",
  "precio": 2500,
  "descripcion": "Hamburguesa con carne, lechuga, tomate y queso"
}
```

#### PUT `/platos/:id`
Actualizar plato (Admin)
**Headers:** `Authorization: Bearer <token>`

#### DELETE `/platos/:id`
Eliminar plato (Admin)
**Headers:** `Authorization: Bearer <token>`

### Pedidos

#### GET `/pedidos`
Obtener todos los pedidos (Admin)
**Headers:** `Authorization: Bearer <token>`

#### GET `/pedidos/usuario`
Obtener pedidos del usuario autenticado
**Headers:** `Authorization: Bearer <token>`

#### GET `/pedidos/:id`
Obtener pedido por ID (Admin)
**Headers:** `Authorization: Bearer <token>`

#### POST `/pedidos`
Crear pedido
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "platos": [
    {
      "id": 1,
      "cantidad": 2
    },
    {
      "id": 3,
      "cantidad": 1
    }
  ]
}
```

#### PUT `/pedidos/:id/aceptar`
Aceptar pedido (Admin)
**Headers:** `Authorization: Bearer <token>`

#### PUT `/pedidos/:id/comenzar`
Comenzar preparación (Admin)
**Headers:** `Authorization: Bearer <token>`

#### PUT `/pedidos/:id/entregar`
Marcar como entregado (Admin)
**Headers:** `Authorization: Bearer <token>`

#### DELETE `/pedidos/:id`
Eliminar pedido (Admin)
**Headers:** `Authorization: Bearer <token>`

## 🗄️ Base de Datos

### Modelos

#### Usuarios
- `id` (PK, auto-increment)
- `nombre` (string)
- `apellido` (string)
- `email` (string, unique)
- `password` (string, hashed)
- `admin` (boolean, default: false)

#### Platos
- `id` (PK, auto-increment)
- `tipo` (string: "principal", "combo", "postre")
- `nombre` (string)
- `precio` (integer)
- `descripcion` (string)

#### Pedidos
- `id` (PK, auto-increment)
- `id_usuario` (FK → Usuarios.id)
- `fecha` (date)
- `estado` (string: "pendiente", "aceptado", "en camino", "entregado")

#### PlatosXPedidos
- `id` (PK, auto-increment)
- `id_pedido` (FK → Pedidos.id)
- `id_plato` (FK → Platos.id)
- `cantidad` (integer)

### Asociaciones

- `Usuario` → `hasMany(Pedido)`
- `Pedido` → `belongsTo(Usuario)`
- `Pedido` → `belongsToMany(Plato)` through `PlatosXPedidos`
- `Plato` → `belongsToMany(Pedido)` through `PlatosXPedidos`

## 📊 Datos de Ejemplo

### Crear Usuario Admin Manualmente

Para crear un usuario administrador, ejecuta este SQL en tu base de datos:

```sql
INSERT INTO usuarios (nombre, apellido, email, password, admin)
VALUES (
  'Admin',
  'Sistema',
  'admin@burgerandco.com',
  '$2a$10$hashed_password_here',  -- Reemplazar con hash real
  true
);
```

**Nota:** Para generar el hash de contraseña, puedes usar el endpoint de registro y luego actualizar manualmente el campo `admin` a `true` en la base de datos.

### Seed de Platos (10 platos de ejemplo)

```sql
-- Principales
INSERT INTO platos (tipo, nombre, precio, descripcion) VALUES
('principal', 'Burger Clásica', 2500, 'Carne, lechuga, tomate, queso cheddar'),
('principal', 'Burger BBQ', 2800, 'Carne, bacon, cebolla caramelizada, salsa BBQ'),
('principal', 'Burger Vegetariana', 2300, 'Medallón vegetal, aguacate, tomate, lechuga'),
('principal', 'Burger Doble', 3200, 'Doble carne, doble queso, lechuga, tomate'),
('principal', 'Burger Premium', 3500, 'Carne wagyu, queso brie, rúcula, tomate cherry');

-- Combos
INSERT INTO platos (tipo, nombre, precio, descripcion) VALUES
('combo', 'Combo Clásico', 3500, 'Burger clásica + papas + bebida'),
('combo', 'Combo Premium', 4500, 'Burger premium + papas gourmet + bebida premium'),
('combo', 'Combo Familiar', 8000, '2 burgers + 2 papas + 2 bebidas + nuggets');

-- Postres
INSERT INTO platos (tipo, nombre, precio, descripcion) VALUES
('postre', 'Brownie con Helado', 1800, 'Brownie casero con helado de vainilla'),
('postre', 'Cheesecake', 2000, 'Cheesecake de frutos rojos');
```

### Seed de Pedidos (2 pedidos de ejemplo)

Primero necesitas tener usuarios y platos creados. Luego:

```sql
-- Pedido 1
INSERT INTO pedidos (id_usuario, fecha, estado) VALUES
(1, NOW(), 'pendiente');

INSERT INTO platosxpedidos (id_pedido, id_plato, cantidad) VALUES
(1, 1, 2),
(1, 6, 1);

-- Pedido 2
INSERT INTO pedidos (id_usuario, fecha, estado) VALUES
(1, NOW(), 'aceptado');

INSERT INTO platosxpedidos (id_pedido, id_plato, cantidad) VALUES
(2, 2, 1),
(2, 9, 1);
```

## 🎨 Características del Frontend

### Páginas Públicas
- **Landing Page**: Presentación de Burger & Co
- **Login/Registro**: Autenticación de usuarios
- **Listado de Platos**: Menú con filtros por tipo
- **Detalle de Plato**: Vista detallada de cada plato

### Páginas de Usuario
- **Carrito**: Gestión de productos (localStorage)
- **Mis Pedidos**: Historial de pedidos del usuario
- **Perfil**: Información del usuario

### Páginas de Admin
- **CRUD de Platos**: Crear, editar, eliminar platos
- **Lista de Pedidos**: Ver todos los pedidos
- **Detalle de Pedido**: Gestionar estados y eliminar pedidos

### Diseño
- **Paleta de colores**: Blanco base, acentos en dorado (#f59e0b) y azul eléctrico (#3b82f6)
- **Tipografía**: Kalam (handwritten) + Inter (sans-serif)
- **Modo oscuro**: Toggle disponible en el navbar
- **Animaciones**: Framer Motion para transiciones suaves
- **Responsive**: Diseño adaptable a móviles y tablets

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt (10 rounds)
- JWT tokens con expiración de 1 hora
- Validación de datos en backend
- Protección de rutas en frontend
- Manejo de errores 401 (redirección a login)

## 📝 Notas Importantes

1. **Usuario Admin**: Debe crearse manualmente en la base de datos
2. **Token JWT**: Se almacena en localStorage del navegador
3. **Carrito**: Se guarda en localStorage (no requiere autenticación para agregar)
4. **CORS**: Configurado para permitir requests desde el frontend
5. **Base de Datos**: Se sincroniza automáticamente al iniciar el servidor (alter: true)

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
- Verificar que `DB_URL` en `.env` sea correcta
- Verificar que la base de datos Neon esté activa
- Verificar conexión a internet

### Error 401 (Unauthorized)
- Verificar que el token esté presente en localStorage
- Verificar que el token no haya expirado
- Hacer login nuevamente

### Error al crear pedido
- Verificar que el usuario esté autenticado
- Verificar que el carrito tenga items
- Verificar que los IDs de platos existan en la base de datos

## 👥 Autores

- García
- Bournissen
- Nakab
- Schvarztman

## 📄 Licencia

Este proyecto es parte de un trabajo práctico académico.

---

**Burger & Co** - Hamburguesas Premium 🍔
