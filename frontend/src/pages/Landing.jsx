import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center relative bg-gradient-to-br from-white via-gold-50/50 to-electric-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold-200/20 dark:bg-gold-800/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-electric-200/20 dark:bg-electric-800/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-9xl md:text-[12rem] mb-6 filter drop-shadow-2xl"
              animate={{ 
                rotate: [0, 5, -5, 5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2
              }}
            >
              🍔
            </motion.div>
            <motion.h1
              className="text-7xl md:text-9xl font-handwritten font-bold mb-6 text-gradient"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              Burger & Co
            </motion.h1>
            <motion.p
              className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-4 max-w-3xl mx-auto font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Hamburguesas premium con los mejores ingredientes
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Sabor que transforma momentos en experiencias inolvidables
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {isAuthenticated ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/platos" className="btn-primary text-lg px-12 py-4 text-xl">
                    Explorar Menú
                  </Link>
                </motion.div>
              ) : (
                <>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link to="/register" className="btn-primary text-lg px-12 py-4 text-xl">
                      Comenzar Experiencia
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link to="/platos" className="btn-secondary text-lg px-12 py-4 text-xl">
                      Ver Menú
                    </Link>
                  </motion.div>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gold-50/30 dark:from-gray-800 dark:to-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-5xl font-handwritten font-bold text-center mb-4 text-gradient"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ¿Por qué elegirnos?
          </motion.h2>
          <motion.p
            className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Experiencia culinaria de clase mundial
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🥩',
                title: 'Ingredientes Premium',
                description: 'Seleccionamos cuidadosamente los mejores ingredientes frescos y de origen local para garantizar la máxima calidad en cada bocado.',
                color: 'from-red-500 to-red-600',
              },
              {
                icon: '⚡',
                title: 'Preparación Artesanal',
                description: 'Cada hamburguesa es preparada con dedicación y atención al detalle, respetando técnicas culinarias tradicionales.',
                color: 'from-electric-500 to-electric-600',
              },
              {
                icon: '🌟',
                title: 'Experiencia Única',
                description: 'No solo vendemos hamburguesas, creamos momentos memorables que transforman una comida en una experiencia gastronómica excepcional.',
                color: 'from-gold-500 to-gold-600',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="card-premium text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div
                  className="text-7xl mb-6 filter drop-shadow-lg"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;

