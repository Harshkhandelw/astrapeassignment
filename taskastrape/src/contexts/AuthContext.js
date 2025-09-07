import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const LOCAL_STORAGE_KEY = 'ecommerce-auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signup = (username, password) => {
    const newUser = { username, password };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const login = (username, password) => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storedUser) return false;
    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.username === username && parsedUser.password === password) {
      setUser(parsedUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}