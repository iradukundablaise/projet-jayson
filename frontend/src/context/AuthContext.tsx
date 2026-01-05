"use client";

import { createContext, useState, useContext, useEffect, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  // La fonction login prend le token JWT généré par votre backend
  login: (jwtToken: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  // Charge le token depuis localStorage au démarrage
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Fonction appelée par Login.tsx
  const login = useCallback((jwtToken: string) => {
    localStorage.setItem('authToken', jwtToken);
    setToken(jwtToken);
    router.push('/dashboard'); // Redirige après la connexion réussie
  }, [router]);

  // Fonction de déconnexion
  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    setToken(null);
    router.push('/'); // Redirige vers la page de connexion
  }, [router]);

  return (
    <AuthContext.Provider value={{ 
      token, 
      isAuthenticated: !!token, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour utilisation dans les composants
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};