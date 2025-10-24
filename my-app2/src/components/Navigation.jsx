// components/Navigation.jsx - Обновим
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const Navigation = ({ onCartOpen }) => {
  const { getTotalItems } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <NavLink to="/" className="brand-link">
          <span className="brand-icon"></span>
          <span className="brand-text">OneNote</span>
        </NavLink>
      </div>
      
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          🏠 Главная
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          🛍️ Товары
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          🛒 Корзина
        </NavLink>
        {user?.role === 'admin' && (
          <NavLink to="/admin/discounts" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            ⚙️ Админка
          </NavLink>
        )}
      </div>

      <div className="nav-controls">
        {user ? (
          <div className="user-info">
            <span className="user-name">👤 {user.name}</span>
            {user.personalDiscount > 0 && (
              <span className="user-discount">-{user.personalDiscount}%</span>
            )}
            <button onClick={handleLogout} className="logout-btn">
              Выйти
            </button>
          </div>
        ) : (
          <NavLink to="/login" className="nav-link">
            🔐 Войти
          </NavLink>
        )}
        
        <div className="cart-icon-wrapper" onClick={onCartOpen}>
          <div className="cart-icon">
            🛒
            {getTotalItems() > 0 && (
              <span className="cart-count">{getTotalItems()}</span>
            )}
          </div>
        </div>
        
        <button onClick={toggleTheme} className="theme-toggle" title={isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}>
          {isDark ? '😎' : '😴'}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;