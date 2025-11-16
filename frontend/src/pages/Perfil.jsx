import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';

const Perfil = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-handwritten font-bold mb-8 text-gray-900 dark:text-white">
          Mi Perfil
        </h1>

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
                Nombre
              </label>
              <p className="text-xl font-semibold">{user.nombre}</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
                Apellido
              </label>
              <p className="text-xl font-semibold">{user.apellido}</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
                Email
              </label>
              <p className="text-xl font-semibold">{user.email}</p>
            </div>

            {user.admin && (
              <div className="mt-4 p-4 bg-gold-100 dark:bg-gold-900 rounded-lg">
                <p className="text-gold-700 dark:text-gold-300 font-semibold">
                  👑 Cuenta de Administrador
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Perfil;

