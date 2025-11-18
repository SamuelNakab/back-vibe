import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { pedidosAPI } from '../services/api';
import { motion } from 'framer-motion';

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();

  useEffect(() => {
    fetchPedidos();
  }, [location.pathname]); // Refetch when navigating to this page

  const fetchPedidos = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await pedidosAPI.getByUser();
      console.log('Pedidos response:', response);
      
      if (response && response.data) {
        // Handle both array and object responses
        const pedidosData = Array.isArray(response.data) 
          ? response.data 
          : (response.data.pedidos || []);
        setPedidos(pedidosData);
      } else {
        setError('No se pudieron cargar los pedidos. Por favor recarga la página.');
        setPedidos([]);
      }
    } catch (error) {
      console.error('Error fetching pedidos:', error);
      const errorMessage = error.response?.data?.message;
      
      // Check if it's an admin access error (403)
      if (error.response?.status === 403) {
        setError(
          'Error de permisos. Por favor verifica que estés autenticado correctamente. Si el problema persiste, contacta al administrador.'
        );
      } else if (error.response?.status === 401) {
        setError('Tu sesión ha expirado. Por favor inicia sesión nuevamente.');
        // Redirect to login after 2 seconds
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        setError(
          errorMessage || 
          'Error al cargar los pedidos. Verifica tu conexión e intenta nuevamente.'
        );
      }
      setPedidos([]);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoColor = (estado) => {
    const colors = {
      pendiente: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg',
      aceptado: 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg',
      'en camino': 'bg-gradient-to-r from-purple-400 to-purple-500 text-white shadow-lg',
      entregado: 'bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg',
    };
    return colors[estado] || 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200';
  };

  const isPedidoResuelto = (estado) => {
    return estado === 'entregado';
  };

  const pedidosPendientes = pedidos.filter(p => !isPedidoResuelto(p.estado));
  const pedidosResueltos = pedidos.filter(p => isPedidoResuelto(p.estado));

  const getTotal = (pedido) => {
    if (!pedido.platos) return 0;
    return pedido.platos.reduce(
      (total, plato) => {
        // Handle different possible structures from Sequelize
        // Sequelize returns through data with the model name in camelCase
        const cantidad = 
          plato.platosXPedidos?.cantidad ||
          plato.platosxpedidos?.cantidad || 
          plato.PlatosXPedidos?.cantidad ||
          plato.cantidad ||
          1;
        return total + (plato.precio || 0) * cantidad;
      },
      0
    );
  };

  const getCantidad = (plato) => {
    // Sequelize returns through data with the model name in camelCase
    // Since model is PlatosXPedidos, it becomes platosXPedidos
    return (
      plato.platosXPedidos?.cantidad || 
      plato.platosxpedidos?.cantidad || 
      plato.PlatosXPedidos?.cantidad ||
      plato.cantidad ||
      1
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Cargando tus pedidos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-gold-50/30 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-handwritten font-bold text-gradient">
            Mis Pedidos
          </h1>
          <button
            onClick={fetchPedidos}
            className="btn-outline text-sm"
            disabled={loading}
          >
            🔄 Actualizar
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-300 rounded-lg">
            {error}
          </div>
        )}

        {pedidos.length === 0 && !error ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
              No tienes pedidos aún
            </p>
            <Link to="/platos" className="btn-primary">
              Ver Menú
            </Link>
          </div>
        ) : (
          <>
            {/* Pedidos Pendientes */}
            {pedidosPendientes.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-yellow-500">⏳</span>
                  Pedidos Pendientes ({pedidosPendientes.length})
                </h2>
                <div className="space-y-4">
                  {pedidosPendientes.map((pedido) => (
                    <motion.div
                      key={pedido.id}
                      className="card-premium border-l-4 border-yellow-500"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                            Pedido #{pedido.id}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            Fecha: {new Date(pedido.fecha).toLocaleDateString('es-AR', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <span
                          className={`px-6 py-3 rounded-full text-sm font-bold ${getEstadoColor(
                            pedido.estado
                          )}`}
                        >
                          {pedido.estado.charAt(0).toUpperCase() +
                            pedido.estado.slice(1)}
                        </span>
                      </div>

                      {pedido.platos && pedido.platos.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold mb-3 text-lg">Platos:</h4>
                          <ul className="space-y-2">
                            {pedido.platos.map((plato, index) => (
                              <li
                                key={index}
                                className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                              >
                                <span className="text-gray-700 dark:text-gray-300">
                                  {plato.nombre} x{getCantidad(plato)}
                                </span>
                                <span className="font-semibold text-gray-900 dark:text-white">
                                  ${(plato.precio || 0) * getCantidad(plato)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200 dark:border-gray-700">
                        <span className="text-xl font-semibold">Total:</span>
                        <span className="text-3xl font-bold text-gradient">
                          ${getTotal(pedido)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Pedidos Resueltos */}
            {pedidosResueltos.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Pedidos Completados ({pedidosResueltos.length})
                </h2>
                <div className="space-y-4">
                  {pedidosResueltos.map((pedido) => (
                    <motion.div
                      key={pedido.id}
                      className="card border-l-4 border-green-500 opacity-90"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 0.9, x: 0 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">
                            Pedido #{pedido.id}
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Fecha: {new Date(pedido.fecha).toLocaleDateString('es-AR')}
                          </p>
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold ${getEstadoColor(
                            pedido.estado
                          )}`}
                        >
                          {pedido.estado.charAt(0).toUpperCase() +
                            pedido.estado.slice(1)}
                        </span>
                      </div>

                      {pedido.platos && pedido.platos.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold mb-2 text-sm">Platos:</h4>
                          <ul className="space-y-1">
                            {pedido.platos.map((plato, index) => (
                              <li
                                key={index}
                                className="flex justify-between text-gray-500 dark:text-gray-400 text-sm"
                              >
                                <span>
                                  {plato.nombre} x{getCantidad(plato)}
                                </span>
                                <span>
                                  ${(plato.precio || 0) * getCantidad(plato)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-semibold">Total:</span>
                        <span className="text-xl font-bold text-gold-600 dark:text-gold-400">
                          ${getTotal(pedido)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Pedidos;

