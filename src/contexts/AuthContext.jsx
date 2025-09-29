import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simple mock authentication - you can customize this logic
    if (email && password) {
      const mockUser = {
        id: Date.now().toString(),
        email: email,
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return {};
    }
    return { error: 'Please provide email and password' };
  };

  const signup = async (email, password) => {
    // Simple mock signup - you can customize this logic
    if (email && password) {
      const mockUser = {
        id: Date.now().toString(),
        email: email,
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return {};
    }
    return { error: 'Please provide email and password' };
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  
  const value = {
    user,
    isLoading,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};