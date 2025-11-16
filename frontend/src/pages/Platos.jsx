import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { platosAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';

const Platos = () => {
  const [platos, setPlatos] = useState([]);
  const [filteredPlatos, setFilteredPlatos] = useState([]);
  const [tipoFilter, setTipoFilter] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchPlatos();
  }, []);

  useEffect(() => {
    if (tipoFilter === 'todos') {
      setFilteredPlatos(platos);
    } else {
      setFilteredPlatos(platos.filter((p) => p.tipo === tipoFilter));
    }
  }, [tipoFilter, platos]);

  const fetchPlatos = async () => {
    try {
      const response = await platosAPI.getAll();
      if (response && response.data) {
        setPlatos(response.data);
        setFilteredPlatos(response.data);
      } else {
        console.error('Invalid response format:', response);
        setError('Error al cargar los platos. Por favor recarga la página.');
      }
    } catch (error) {
      console.error('Error fetching platos:', error);
      setError(
        error.response?.data?.message ||
          'Error al conectar con el servidor. Verifica que el backend esté corriendo.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (plato) => {
    addToCart(plato, 1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Cargando menú...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-gold-50/30 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-handwritten font-bold text-center mb-4 text-gray-900 dark:text-white">
          Nuestro Menú
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
          Descubre nuestras creaciones culinarias premium
        </p>

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-300 rounded-lg text-center">
            {error}
            <button
              onClick={fetchPlatos}
              className="ml-4 underline font-semibold"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['todos', 'principal', 'combo', 'postre'].map((tipo) => (
            <motion.button
              key={tipo}
              onClick={() => setTipoFilter(tipo)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                tipoFilter === tipo
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gold-50 dark:hover:bg-gold-900/20 border-2 border-gray-200 dark:border-gray-700 hover:border-gold-300 dark:hover:border-gold-700 shadow-md hover:shadow-lg'
              }`}
            >
              {tipo === 'todos'
                ? 'Todos'
                : tipo.charAt(0).toUpperCase() + tipo.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Platos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlatos.map((plato, index) => (
            <motion.div
              key={plato.id}
              className="card-premium"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="text-7xl mb-4 filter drop-shadow-lg"
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  {plato.tipo === 'principal' && '🍔'}
                  {plato.tipo === 'combo' && '🍟'}
                  {plato.tipo === 'postre' && '🍰'}
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {plato.nombre}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed min-h-[3rem]">
                  {plato.descripcion}
                </p>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-3xl font-bold text-gradient">
                    ${plato.precio}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to={`/platos/${plato.id}`}
                  className="btn-outline flex-1 text-center text-sm"
                >
                  Ver Detalle
                </Link>
                <motion.button
                  onClick={() => handleAddToCart(plato)}
                  className="btn-primary flex-1 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Agregar
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPlatos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No hay platos disponibles en esta categoría.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Platos;

