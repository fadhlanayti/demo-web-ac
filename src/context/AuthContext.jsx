import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('pdt_current_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing stored user', e);
      }
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('pdt_users') || '[]');
    const foundUser = users.find(u => u.email === email);
    
    if (!foundUser || foundUser.password !== password) {
      return { success: false, error: 'Email atau password salah' };
    }
    
    const { password: _, ...userWithoutPassword } = foundUser;
    localStorage.setItem('pdt_current_user', JSON.stringify(userWithoutPassword));
    setUser(userWithoutPassword);
    
    return { success: true };
  };

  const register = ({ name, email, phone, password }) => {
    if (!name) return { success: false, error: 'Nama diperlukan' };
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return { success: false, error: 'Format email tidak valid' };
    if (!password || password.length < 6) return { success: false, error: 'Password minimal 6 karakter' };
    
    const users = JSON.parse(localStorage.getItem('pdt_users') || '[]');
    
    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Email sudah terdaftar' };
    }
    
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      phone,
      password
    };
    
    users.push(newUser);
    localStorage.setItem('pdt_users', JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('pdt_current_user', JSON.stringify(userWithoutPassword));
    setUser(userWithoutPassword);
    
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('pdt_current_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
