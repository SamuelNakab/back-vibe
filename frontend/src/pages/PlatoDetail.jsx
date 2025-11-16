import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { platosAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';

const PlatoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plato, setPlato] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchPlato();
  }, [id]);

  const fetchPlato = async () => {
    try {
      const response = await platosAPI.getById(id);
      setPlato(response.data);
    } catch (error) {
      console.error('Error fetching plato:', error);
      navigate('/platos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(plato, cantidad);
    navigate('/carrito');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold-500"></div>
      </div>
    );
  }

  if (!plato) {
    return null;
  }

  const iconMap = {
    principal: '🍔',
    combo: '🍟',
    postre: '🍰',
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/platos"
          className="text-electric-600 dark:text-electric-400 hover:underline mb-4 inline-block"
        >
          ← Volver al menú
        </Link>

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-9xl mb-4">{iconMap[plato.tipo]}</div>
              <span className="inline-block px-4 py-2 bg-gold-100 dark:bg-gold-900 text-gold-700 dark:text-gold-300 rounded-full text-sm font-semibold">
                {plato.tipo.charAt(0).toUpperCase() + plato.tipo.slice(1)}
              </span>
            </div>

            <div>
              <h1 className="text-4xl font-handwritten font-bold mb-4 text-gray-900 dark:text-white">
                {plato.nombre}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                {plato.descripcion}
              </p>
              <p className="text-4xl font-bold text-gold-600 dark:text-gold-400 mb-8">
                ${plato.precio}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Cantidad
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                      className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-12 text-center">
                      {cantidad}
                    </span>
                    <button
                      onClick={() => setCantidad(cantidad + 1)}
                      className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button onClick={handleAddToCart} className="btn-primary w-full">
                  Agregar al Carrito - ${plato.precio * cantidad}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlatoDetail;

