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
      setPlatos(response.data);
      setFilteredPlatos(response.data);
    } catch (error) {
      console.error('Error fetching platos:', error);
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-handwritten font-bold text-center mb-8 text-gray-900 dark:text-white">
          Nuestro Menú
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {['todos', 'principal', 'combo', 'postre'].map((tipo) => (
            <button
              key={tipo}
              onClick={() => setTipoFilter(tipo)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                tipoFilter === tipo
                  ? 'bg-gold-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gold-100 dark:hover:bg-gold-900'
              }`}
            >
              {tipo === 'todos'
                ? 'Todos'
                : tipo.charAt(0).toUpperCase() + tipo.slice(1)}
            </button>
          ))}
        </div>

        {/* Platos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlatos.map((plato) => (
            <motion.div
              key={plato.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">
                  {plato.tipo === 'principal' && '🍔'}
                  {plato.tipo === 'combo' && '🍟'}
                  {plato.tipo === 'postre' && '🍰'}
                </div>
                <h3 className="text-xl font-semibold mb-2">{plato.nombre}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {plato.descripcion}
                </p>
                <p className="text-2xl font-bold text-gold-600 dark:text-gold-400 mb-4">
                  ${plato.precio}
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/platos/${plato.id}`}
                  className="btn-outline flex-1 text-center"
                >
                  Ver Detalle
                </Link>
                <button
                  onClick={() => handleAddToCart(plato)}
                  className="btn-primary flex-1"
                >
                  Agregar
                </button>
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

