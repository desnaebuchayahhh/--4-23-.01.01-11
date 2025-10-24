import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();

  const getItemTypeLabel = (item) => {
    if (item.type === 'repair') return '🔧 Услуга ремонта';
    if (item.type === 'tradein') return '🔄 Услуга трейд-ина';
    return '📦 Товар';
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Корзина</h2>
        <div className="empty-cart">
          <div>🛒</div>
          <p>Ваша корзина пуста</p>
          <p className="empty-cart-subtitle">Добавьте товары или услуги для продолжения</p>
          <Link to="/products" className="btn-primary">
            Перейти к покупкам
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Корзина ({cart.reduce((sum, item) => sum + item.quantity, 0)} позиций)</h2>
        <button className="btn-secondary" onClick={clearCart}>
          Очистить корзину
        </button>
      </div>
      
      <div className="cart-items-page">
        {cart.map(item => (
          <div key={item.id} className="cart-item-page">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
              <div className="cart-item-type">{getItemTypeLabel(item)}</div>
              <h4>{item.name}</h4>
              <p className="item-description">{item.description}</p>
              {item.duration && (
                <p className="item-duration">⏱️ Длительность: {item.duration} минут</p>
              )}
              <p className="item-price">{(item.finalPrice || item.price).toLocaleString()} ₽ × {item.quantity}</p>
            </div>
            <div className="cart-item-controls">
              <button 
                className="quantity-btn minus"
                onClick={() => updateQuantity(item.id, -1)}
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                className="quantity-btn plus"
                onClick={() => updateQuantity(item.id, 1)}
              >
                +
              </button>
            </div>
            <div className="cart-item-total">
              {((item.finalPrice || item.price) * item.quantity).toLocaleString()} ₽
            </div>
            <button 
              className="remove-item"
              onClick={() => removeFromCart(item.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart-summary-page">
        <div className="summary-details">
          <div className="summary-row">
            <span>Товары:</span>
            <span>{cart.filter(item => item.type === 'product').reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
          </div>
          <div className="summary-row">
            <span>Услуги ремонта:</span>
            <span>{cart.filter(item => item.type === 'repair').reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
          </div>
          <div className="summary-row">
            <span>Услуги трейд-ина:</span>
            <span>{cart.filter(item => item.type === 'tradein').reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
          </div>
          <div className="summary-total">
            <strong>Итого: {getTotalPrice().toLocaleString()} ₽</strong>
          </div>
        </div>
      </div>
      
      <div className="cart-actions-page">
        <Link to="/products" className="btn-secondary">
          Продолжить покупки
        </Link>
        <button className="btn-primary" onClick={() => {
          alert('Заказ оформлен! С вами свяжутся для уточнения деталей услуг.');
          clearCart();
        }}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default CartPage;