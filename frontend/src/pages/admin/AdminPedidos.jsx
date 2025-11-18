import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pedidosAPI } from '../../services/api';
import { motion } from 'framer-motion';

const AdminPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPedidos();
  }, []);

  const fetchPedidos = async () => {
    try {
      const response = await pedidosAPI.getAll();
      setPedidos(response.data);
    } catch (error) {
      console.error('Error fetching pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoColor = (estado) => {
    const colors = {
      pendiente: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
      aceptado: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      rechazado: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
      'en camino': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
      entregado: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    };
    return colors[estado] || 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200';
  };

  const getTotal = (pedido) => {
    if (!pedido.platos) return 0;
    return pedido.platos.reduce(
      (total, plato) =>
        total + plato.precio * (plato.platosxpedidos?.cantidad || 1),
      0
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-handwritten font-bold mb-8 text-gray-900 dark:text-white">
          Todos los Pedidos
        </h1>

        {pedidos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No hay pedidos aún
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pedidos.map((pedido) => (
              <motion.div
                key={pedido.id}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Pedido #{pedido.id}
                    </h3>
                    {pedido.usuario && (
                      <p className="text-gray-600 dark:text-gray-400">
                        Cliente: {pedido.usuario.nombre} {pedido.usuario.apellido} ({pedido.usuario.email})
                      </p>
                    )}
                    <p className="text-gray-600 dark:text-gray-400">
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
                    <h4 className="font-semibold mb-2">Platos:</h4>
                    <ul className="space-y-2">
                      {pedido.platos.map((plato, index) => (
                        <li
                          key={index}
                          className="flex justify-between text-gray-600 dark:text-gray-400"
                        >
                          <span>
                            {plato.nombre} x{plato.platosxpedidos?.cantidad || 1}
                          </span>
                          <span>
                            ${plato.precio * (plato.platosxpedidos?.cantidad || 1)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-gold-600 dark:text-gold-400">
                    ${getTotal(pedido)}
                  </span>
                </div>

                <div className="mt-4">
                  <Link
                    to={`/admin/pedidos/${pedido.id}`}
                    className="btn-primary w-full text-center block"
                  >
                    Ver Detalle / Gestionar
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPedidos;

