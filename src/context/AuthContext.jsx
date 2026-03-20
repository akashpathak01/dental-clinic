import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Mock users for demo
const MOCK_USERS = [
  { id: 1, name: 'Dr. Ahmed Al-Rashid', email: 'admin@dental.com', password: 'admin123', role: 'admin', avatar: 'AA', branch: 'Tubli Branch' },
  { id: 2, name: 'Sarah Johnson', email: 'manager@dental.com', password: 'pass123', role: 'manager', avatar: 'SJ', branch: 'Tubli Branch' },
  { id: 3, name: 'Fatima Hassan', email: 'secretary@dental.com', password: 'pass123', role: 'secretary', avatar: 'FH', branch: 'Tubli Branch' },
  { id: 4, name: 'Dr. Khalid Amir', email: 'dentist@dental.com', password: 'pass123', role: 'dentist', avatar: 'KA', branch: 'Manama Branch' },
  { id: 5, name: 'Nora Al-Sayed', email: 'assistant@dental.com', password: 'pass123', role: 'assistant', avatar: 'NA', branch: 'Manama Branch' },
  { id: 6, name: 'Omar Khalil', email: 'accountant@dental.com', password: 'pass123', role: 'accountant', avatar: 'OK', branch: 'Tubli Branch' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const login = (email, password) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      setError('');
      return true;
    }
    setError('Invalid email or password');
    return false;
  };

  const logout = () => setUser(null);

  const updateUser = (data) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, error, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
