"use client";

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { notify } from '../utils/notifications';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  isAuthenticated: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

interface Address {
  id: string;
  label: string;
  street: string;
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'cash' | 'ewallet';
  label: string;
  last4?: string;
}

// Storage keys
const STORAGE_KEYS = {
  USER: 'foodtarsi_user',
  AUTH_TOKEN: 'foodtarsi_auth_token'
} as const;

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = React.useState<User | null>(null);

  // Load user from sessionStorage on mount
  useEffect(() => {
    try {
      const savedUser = sessionStorage.getItem(STORAGE_KEYS.USER);
      const savedToken = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      
      if (savedUser && savedToken) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Failed to load user from sessionStorage:', error);
    }
  }, []);

  // Save user to sessionStorage whenever it changes
  useEffect(() => {
    try {
      if (user) {
        sessionStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'mock-jwt-token-' + Date.now());
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.USER);
        sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      }
    } catch (error) {
      console.error('Failed to save user to sessionStorage:', error);
    }
  }, [user]);

  // Mock authentication functions
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Test accounts - any of these work
      const testAccounts = [
        { email: 'user@foodtarsi.com', password: 'password123', name: 'John Doe', phone: '+63 912 3456' },
        { email: 'caloy@gmail.com', password: 'password123', name: 'Juan Dela Cruz', phone: '+63 912 345 6789' },
        { email: 'test@test.com', password: 'test123', name: 'Test User', phone: '+63 999 999 9999' },
      ];

      const matchedAccount = testAccounts.find(
        acc => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
      );

      if (matchedAccount) {
        const mockUser: User = {
          id: '1',
          name: matchedAccount.name,
          email: matchedAccount.email,
          phone: matchedAccount.phone,
          avatar: matchedAccount.email.toLowerCase() === 'user@foodtarsi.com' ? '/logo.png' : 'https://images.unsplash.com/photo-1535713875002-d1dcaee79e8?w=100&h=100&fit=crop',
          addresses: [
            {
              id: '1',
              label: 'Home',
              street: '123 Main St, Manila, Philippines',
              isDefault: true
            }
          ],
          paymentMethods: [
            {
              id: '1',
              type: 'card',
              label: 'Visa ending in 4242',
              last4: '4242'
            }
          ]
        };
        
        setUser(mockUser);
        notify.success(`Welcome back, ${matchedAccount.name}!`);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock registration logic
      if (userData.email && userData.password) {
        const mockUser: User = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1dcaee79e8?w=100&h=100&fit=crop',
          addresses: [],
          paymentMethods: []
        };
        
        setUser(mockUser);
        notify.success(`Welcome, ${userData.name}! Account created`);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEYS.USER);
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    notify.info('Logged out successfully');
  };

  const updateUser = (userData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...userData } : null);
  };

  const isAuthenticated = !!user;

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
