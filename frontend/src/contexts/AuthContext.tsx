import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

interface User {
  id: number; username: string; email: string;
  fullName?: string; onboardingCompleted: boolean; profilePicture?: string;
}

interface AuthCtx {
  user: User | null; token: string | null; isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (p: Partial<User>) => void;
}

const AuthContext = createContext<AuthCtx>({
  user: null, token: null, isLoading: true,
  login: () => {}, logout: () => {}, updateUser: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('access_token');
    if (saved) {
      setToken(saved);
      api.defaults.headers.common['Authorization'] = `Bearer ${saved}`;
      api.get<User>('/auth/me')
        .then((r) => setUser(r.data))
        .catch(() => localStorage.removeItem('access_token'))
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  function login(t: string, u: User) {
    localStorage.setItem('access_token', t);
    api.defaults.headers.common['Authorization'] = `Bearer ${t}`;
    setToken(t); setUser(u);
  }

  function logout() {
    localStorage.removeItem('access_token');
    delete api.defaults.headers.common['Authorization'];
    setToken(null); setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout, updateUser: (p) => setUser((prev) => prev ? { ...prev, ...p } : prev) }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
