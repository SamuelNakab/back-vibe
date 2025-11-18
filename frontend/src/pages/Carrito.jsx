import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { pedidosAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Carrito = () => {
  const { cart, updateQuantity, removeFromCart, getTotal, clearCart } =
    useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [showSuccess, setShowSuccess] = useState(false);

  const handleCreatePedido = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      setMessage('El carrito está vacío');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const platos = cart.map((item) => ({
        id: item.id,
        cantidad: item.cantidad,
      }));

      await pedidosAPI.create(platos);
      
      // Clear cart after successful creation
      clearCart();
      
      // Show success message
      setShowSuccess(true);
      setLoading(false);
      
      // Navigate to pedidos page after showing success message
      setTimeout(() => {
        navigate('/pedidos');
      }, 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Error al crear el pedido. Por favor intenta nuevamente.'
      );
      setLoading(false);
    }
  };

  // Show success message screen
  if (showSuccess) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          className="max-w-2xl mx-auto text-center card-premium"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ 
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 0.5 }}
          >
            ✅
          </motion.div>
          <h1 className="text-4xl font-handwritten font-bold mb-4 text-gradient">
            Pedido correctamente realizado
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Redirigiendo a tus pedidos...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gold-500"></div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-handwritten font-bold mb-4 text-gray-900 dark:text-white">
            Tu carrito está vacío
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Agrega algunos platos deliciosos a tu carrito
          </p>
          <Link to="/platos" className="btn-primary">
            Ver Menú
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-handwritten font-bold mb-8 text-gray-900 dark:text-white">
          Carrito de Compras
        </h1>

        {message && (
          <div
            className={`mb-4 p-4 rounded-lg ${
              message.includes('correctamente')
                ? 'bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-300'
                : 'bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-300'
            }`}
          >
            {message}
          </div>
        )}

        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              className="card flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="text-4xl">
                  {item.tipo === 'principal' && '🍔'}
                  {item.tipo === 'combo' && '🍟'}
                  {item.tipo === 'postre' && '🍰'}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{item.nombre}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    ${item.precio} c/u
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                    className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">
                    {item.cantidad}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                    className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>

                <p className="text-xl font-bold text-gold-600 dark:text-gold-400 w-24 text-right">
                  ${item.precio * item.cantidad}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 text-xl"
                >
                  🗑️
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <span className="text-2xl font-semibold">Total:</span>
            <span className="text-3xl font-bold text-gold-600 dark:text-gold-400">
              ${getTotal()}
            </span>
          </div>

          <div className="flex gap-4">
            <Link to="/platos" className="btn-outline flex-1 text-center">
              Seguir Comprando
            </Link>
            <button
              onClick={handleCreatePedido}
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? 'Creando pedido...' : 'Crear Pedido'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carrito;

