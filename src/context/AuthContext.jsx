import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_USER = 'currentUser';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null);

  useEffect(() => {
    try {
      const u = localStorage.getItem(STORAGE_USER);
      if (u) setUserState(JSON.parse(u));
    } catch (_) {}
  }, []);

  const setUser = (u) => {
    setUserState(u);
    if (u) localStorage.setItem(STORAGE_USER, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_USER);
  };

  const logout = () => {
    setUserState(null);
    localStorage.removeItem(STORAGE_USER);
  };

  const value = {
    user,
    isLoggedIn: !!user,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
