import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ServiceProvider } from './contexts/ServiceContext';
import Navigation from './components/Navigation';
import CartModal from './components/CartModal'; 
import Home from './pages/Home';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Login from './pages/Login';
import DiscountManager from './components/admin/DiscountManager';
import './App.css';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="app">
      <Router>
        <Navigation onCartOpen={() => setIsCartOpen(true)} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              } 
            />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin/discounts" 
              element={
                <ProtectedRoute adminOnly={true}>
                  <DiscountManager />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <CartModal isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </Router>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ServiceProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </ServiceProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;