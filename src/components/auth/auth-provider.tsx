'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem('clash-central-auth');
      if (storedAuth) {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Could not access localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback((email: string) => {
    try {
      localStorage.setItem('clash-central-auth', JSON.stringify({ email, loggedInAt: Date.now() }));
      setIsAuthenticated(true);
      router.push('/dashboard');
    } catch (error) {
      console.error('Could not access localStorage:', error);
    }
  }, [router]);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem('clash-central-auth');
      setIsAuthenticated(false);
      router.push('/login');
    } catch (error) {
      console.error('Could not access localStorage:', error);
    }
  }, [router]);

  const value = { isAuthenticated, isLoading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
