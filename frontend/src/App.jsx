import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Platos from './pages/Platos';
import PlatoDetail from './pages/PlatoDetail';

// User pages
import Carrito from './pages/Carrito';
import Pedidos from './pages/Pedidos';
import Perfil from './pages/Perfil';

// Admin pages
import AdminPlatos from './pages/admin/AdminPlatos';
import AdminPedidos from './pages/admin/AdminPedidos';
import AdminPedidoDetail from './pages/admin/AdminPedidoDetail';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Landing />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/platos" element={<Platos />} />
                  <Route path="/platos/:id" element={<PlatoDetail />} />

                  {/* Protected user routes */}
                  <Route
                    path="/carrito"
                    element={
                      <ProtectedRoute>
                        <Carrito />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/pedidos"
                    element={
                      <ProtectedRoute>
                        <Pedidos />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/perfil"
                    element={
                      <ProtectedRoute>
                        <Perfil />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin routes */}
                  <Route
                    path="/admin/platos"
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminPlatos />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/pedidos"
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminPedidos />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/pedidos/:id"
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminPedidoDetail />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
