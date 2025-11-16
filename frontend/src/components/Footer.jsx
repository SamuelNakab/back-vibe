import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-handwritten font-bold text-gold-400 mb-4">
              🍔 Burger & Co
            </h3>
            <p className="text-gray-400">
              Hamburguesas premium con los mejores ingredientes. 
              Sabor que transforma momentos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/platos" className="hover:text-gold-400 transition-colors">
                  Menú
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-gold-400 transition-colors">
                  Inicio
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <p className="text-gray-400">
              📧 info@burgerandco.com<br />
              📱 +54 11 1234-5678
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Burger & Co. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

