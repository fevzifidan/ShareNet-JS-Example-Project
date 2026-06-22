import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api.js';

const normalizeUser = (raw) => {
  if (!raw) return null;
  return {
    ...raw,
    id: raw.userID || raw.id,
  };
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const response = await apiService.get('/auth/me/');
          const responseData = response?.data || response;
          setUser(normalizeUser(responseData));
        } catch (error) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (credentials, config = {}) => {
    try {
      const payload = {
        email: credentials.email || credentials.username || credentials.identifier,
        password: credentials.password,
      };
      const response = await apiService.post('/auth/login/', payload, config);
      const token = response?.access || response?.token || response?.access_token || response?.data?.access;
      const refreshTkn = response?.refresh || response?.refresh_token || response?.data?.refresh;
      const userData = response?.user || response;

      if (token) {
        localStorage.setItem('access_token', token);
        if (refreshTkn) {
          localStorage.setItem('refresh_token', refreshTkn);
        }
        setUser(normalizeUser(userData));
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiService.post('/auth/register/', userData);
      const token = response?.access || response?.token || response?.access_token || response?.data?.access;
      const refreshTkn = response?.refresh || response?.refresh_token || response?.data?.refresh;
      const userInfo = response?.user || response;

      if (token) {
        localStorage.setItem('access_token', token);
        if (refreshTkn) {
          localStorage.setItem('refresh_token', refreshTkn);
        }
        setUser(normalizeUser(userInfo));
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    navigate('/login');
  }, [navigate]);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
