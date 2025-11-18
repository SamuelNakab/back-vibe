import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { encryptToken, decryptToken } from '../utils/tokenEncryption';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const encryptedToken = localStorage.getItem('token');
    if (storedUser && encryptedToken) {
      // Verify token can be decrypted
      const token = decryptToken(encryptedToken);
      if (token) {
        // Parse user data but don't trust the admin field from localStorage
        // It will be verified on the server side
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } else {
        // Token is corrupted, clear everything
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      const { token, usuario } = response.data;
      // Encrypt token before storing
      const encryptedToken = encryptToken(token);
      if (encryptedToken) {
        localStorage.setItem('token', encryptedToken);
        localStorage.setItem('user', JSON.stringify(usuario));
        setUser(usuario);
        return { success: true };
      } else {
        return {
          success: false,
          message: 'Error al guardar el token de sesión',
        };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al iniciar sesión',
      };
    }
  };

  const register = async (usuario) => {
    try {
      await authAPI.register(usuario);
      // Auto-login after successful registration
      const loginResult = await login(usuario.email, usuario.password);
      if (loginResult.success) {
        return { success: true };
      } else {
        return {
          success: false,
          message: 'Cuenta creada, pero error al iniciar sesión automáticamente. Por favor inicia sesión manualmente.',
        };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al registrar usuario',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAdmin: user?.admin || false,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

