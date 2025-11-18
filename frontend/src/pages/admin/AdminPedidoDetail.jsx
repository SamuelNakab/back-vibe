import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { pedidosAPI } from '../../services/api';
import { motion } from 'framer-motion';

const AdminPedidoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPedido();
  }, [id]);

  const fetchPedido = async () => {
    try {
      const response = await pedidosAPI.getById(id);
      setPedido(response.data);
    } catch (error) {
      console.error('Error fetching pedido:', error);
      navigate('/admin/pedidos');
    } finally {
      setLoading(false);
    }
  };

  const handleEstadoChange = async (action) => {
    setMessage('');
    try {
      switch (action) {
        case 'aceptar':
          await pedidosAPI.aceptar(id);
          setMessage('Pedido aceptado correctamente');
          break;
        case 'rechazar':
          if (!confirm('¿Estás seguro de rechazar este pedido?')) {
            return;
          }
          await pedidosAPI.rechazar(id);
          setMessage('Pedido rechazado correctamente');
          break;
        case 'comenzar':
          await pedidosAPI.comenzar(id);
          setMessage('Pedido comenzado correctamente');
          break;
        case 'entregar':
          await pedidosAPI.entregar(id);
          setMessage('Pedido entregado correctamente');
          break;
        default:
          break;
      }
      fetchPedido();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Error al cambiar el estado'
      );
    }
  };

  const handleDelete = async () => {
    if (!confirm('¿Estás seguro de eliminar este pedido?')) {
      return;
    }

    try {
      await pedidosAPI.delete(id);
      navigate('/admin/pedidos');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al eliminar el pedido');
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

  const getTotal = () => {
    if (!pedido?.platos) return 0;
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

  if (!pedido) {
    return null;
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/admin/pedidos"
          className="text-electric-600 dark:text-electric-400 hover:underline mb-4 inline-block"
        >
          ← Volver a pedidos
        </Link>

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

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-handwritten font-bold mb-2">
                Pedido #{pedido.id}
              </h1>
              {pedido.usuario && (
                <p className="text-gray-600 dark:text-gray-400">
                  Cliente: {pedido.usuario.nombre} {pedido.usuario.apellido}
                </p>
              )}
              <p className="text-gray-600 dark:text-gray-400">
                Email: {pedido.usuario?.email}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Fecha: {new Date(pedido.fecha).toLocaleDateString('es-AR')}
              </p>
            </div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${getEstadoColor(
                pedido.estado
              )}`}
            >
              {pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Platos:</h2>
            <div className="space-y-3">
              {pedido.platos?.map((plato, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div>
                    <p className="font-semibold">{plato.nombre}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Cantidad: {plato.platosxpedidos?.cantidad || 1} | ${plato.precio} c/u
                    </p>
                  </div>
                  <p className="font-bold text-gold-600 dark:text-gold-400">
                    ${plato.precio * (plato.platosxpedidos?.cantidad || 1)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700 mb-6">
            <span className="text-xl font-semibold">Total:</span>
            <span className="text-3xl font-bold text-gold-600 dark:text-gold-400">
              ${getTotal()}
            </span>
          </div>

          {/* Estado Actions */}
          <div className="space-y-3">
            {pedido.estado === 'pendiente' && (
              <>
                <button
                  onClick={() => handleEstadoChange('aceptar')}
                  className="btn-secondary w-full"
                >
                  Aceptar Pedido
                </button>
                <button
                  onClick={() => handleEstadoChange('rechazar')}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 w-full"
                >
                  Rechazar Pedido
                </button>
              </>
            )}

            {pedido.estado === 'aceptado' && (
              <button
                onClick={() => handleEstadoChange('comenzar')}
                className="btn-secondary w-full"
              >
                Comenzar Preparación
              </button>
            )}

            {pedido.estado === 'en camino' && (
              <button
                onClick={() => handleEstadoChange('entregar')}
                className="btn-secondary w-full"
              >
                Marcar como Entregado
              </button>
            )}

            {pedido.estado === 'entregado' && (
              <div className="p-4 bg-green-100 dark:bg-green-900 rounded-lg text-center">
                <p className="text-green-700 dark:text-green-300 font-semibold">
                  ✓ Pedido entregado
                </p>
              </div>
            )}

            {pedido.estado === 'rechazado' && (
              <div className="p-4 bg-red-100 dark:bg-red-900 rounded-lg text-center">
                <p className="text-red-700 dark:text-red-300 font-semibold">
                  ✗ Pedido rechazado
                </p>
              </div>
            )}

            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 w-full"
            >
              Eliminar Pedido
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPedidoDetail;

