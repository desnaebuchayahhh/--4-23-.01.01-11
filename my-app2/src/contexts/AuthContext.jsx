import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          const users = [
            {
              id: 1,
              email: 'admin@example.com',
              password: 'admin',
              name: 'Администратор',
              role: 'admin',
              personalDiscount: 15
            },
            {
              id: 2,
              email: 'user@example.com',
              password: 'user',
              name: 'Иван Петров',
              role: 'user',
              personalDiscount: 5
            }
          ];
          
          const foundUser = users.find(u => u.email === email && u.password === password);
          if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            resolve(userWithoutPassword);
          } else {
            resolve(null);
          }
        }, 1000);
      });

      if (response) {
        setUser(response);
        localStorage.setItem('user', JSON.stringify(response));
        return { success: true };
      } else {
        return { success: false, error: 'Неверный email или пароль' };
      }
    } catch (error) {
      return { success: false, error: 'Ошибка при входе' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};