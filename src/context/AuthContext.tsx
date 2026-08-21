import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';
import { useToast } from './ToastContext';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: { name?: string; phone?: string }) => Promise<void>;
  loginAsDemoAdmin: () => Promise<void>;
  loginAsDemoCustomer: () => Promise<void>;
  isAdmin: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('yasirkart_token'));
  const [loading, setLoading] = useState<boolean>(true);
  const { success, error } = useToast();

  useEffect(() => {
    const fetchMe = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const data = await api.getMe();
        setUser(data.user);
      } catch (err) {
        console.error('Session verification failed:', err);
        localStorage.removeItem('yasirkart_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [token]);

  const login = async (email: string, password: string) => {
    try {
      const data = await api.login({ email, password });
      localStorage.setItem('yasirkart_token', data.token);
      setToken(data.token);
      setUser(data.user);
      success(`Welcome back, ${data.user.name}!`, 'Login Successful');
    } catch (err: any) {
      error(err.message || 'Login failed. Please verify credentials.', 'Authentication Error');
      throw err;
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    try {
      const data = await api.register({ name, email, password, phone });
      localStorage.setItem('yasirkart_token', data.token);
      setToken(data.token);
      setUser(data.user);
      success(`Welcome to YasirKart, ${data.user.name}!`, 'Account Created');
    } catch (err: any) {
      error(err.message || 'Registration failed.', 'Signup Error');
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('yasirkart_token');
    setToken(null);
    setUser(null);
    success('You have been logged out safely.', 'Logged Out');
  };

  const updateUser = async (updates: { name?: string; phone?: string }) => {
    try {
      const data = await api.updateProfile(updates);
      setUser(data.user);
      success('Profile updated successfully!', 'Profile Updated');
    } catch (err: any) {
      error(err.message || 'Failed to update profile.');
      throw err;
    }
  };

  const loginAsDemoAdmin = async () => {
    await login('admin@yasirkart.com', 'Admin123');
  };

  const loginAsDemoCustomer = async () => {
    await login('customer@yasirkart.com', 'Password123');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUser,
        loginAsDemoAdmin,
        loginAsDemoCustomer,
        isAdmin: user?.role === 'ADMIN',
        isAuthenticated: !!user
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
