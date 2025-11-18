import { useState, useEffect } from 'react';
import { platosAPI } from '../../services/api';
import { motion } from 'framer-motion';

const AdminPlatos = () => {
  const [platos, setPlatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlato, setEditingPlato] = useState(null);
  const [formData, setFormData] = useState({
    tipo: 'principal',
    nombre: '',
    precio: '',
    descripcion: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPlatos();
  }, []);

  const fetchPlatos = async () => {
    try {
      const response = await platosAPI.getAll();
      setPlatos(response.data);
    } catch (error) {
      console.error('Error fetching platos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (editingPlato) {
        await platosAPI.update(editingPlato.id, formData);
        setMessage('Plato actualizado correctamente');
      } else {
        await platosAPI.create(formData);
        setMessage('Plato creado correctamente');
      }
      setShowForm(false);
      setEditingPlato(null);
      setFormData({
        tipo: 'principal',
        nombre: '',
        precio: '',
        descripcion: '',
      });
      fetchPlatos();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Error al guardar el plato'
      );
    }
  };

  const handleEdit = (plato) => {
    setEditingPlato(plato);
    setFormData({
      tipo: plato.tipo,
      nombre: plato.nombre,
      precio: plato.precio.toString(),
      descripcion: plato.descripcion,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este plato?')) {
      return;
    }

    try {
      await platosAPI.delete(id);
      setMessage('Plato eliminado correctamente');
      fetchPlatos();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al eliminar el plato');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPlato(null);
    setFormData({
      tipo: 'principal',
      nombre: '',
      precio: '',
      descripcion: '',
    });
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-handwritten font-bold text-gray-900 dark:text-white">
            Administrar Platos
          </h1>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            + Nuevo Plato
          </button>
        </div>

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

        {showForm && (
          <motion.div
            className="card mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-semibold mb-4">
              {editingPlato ? 'Editar Plato' : 'Nuevo Plato'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Tipo
                </label>
                <select
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="principal">Principal</option>
                  <option value="combo">Combo</option>
                  <option value="postre">Postre</option>
                  <option value="burger">Burger</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Precio
                </label>
                <input
                  type="number"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  className="input-field"
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Descripción
                </label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  className="input-field"
                  rows="3"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary flex-1">
                  {editingPlato ? 'Actualizar' : 'Crear'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn-outline flex-1"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platos.map((plato) => (
            <motion.div
              key={plato.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">
                  {plato.tipo === 'principal' && ''}
                  {plato.tipo === 'combo' && '🍟'}
                  {plato.tipo === 'postre' && '🍰'}
                  {plato.tipo === 'burger' && '🍔'}
                </div>
                <h3 className="text-xl font-semibold mb-2">{plato.nombre}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {plato.descripcion}
                </p>
                <p className="text-2xl font-bold text-gold-600 dark:text-gold-400">
                  ${plato.precio}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(plato)}
                  className="btn-outline flex-1 text-sm"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(plato.id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 text-sm"
                >
                  Eliminar
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPlatos;

