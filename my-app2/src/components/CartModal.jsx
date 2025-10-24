import React from 'react';
import { useCart } from '../contexts/CartContext';

const CartModal = ({ isCartOpen, setIsCartOpen }) => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();

  const getItemTypeLabel = (item) => {
    if (item.type === 'repair') return '🔧 Ремонт';
    if (item.type === 'tradein') return '🔄 Трейд-ин';
    return '📦 Товар';
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-modal" onClick={() => setIsCartOpen(false)}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2 className="cart-title">Корзина покупок</h2>
          <button 
            className="close-cart"
            onClick={() => setIsCartOpen(false)}
          >
            ×
          </button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div>🛒</div>
              <p>Ваша корзина пуста</p>
              <p className="empty-cart-subtitle">Добавьте товары или услуги для продолжения</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="cart-item-type">{getItemTypeLabel(item)}</div>
                  <h4 className="cart-item-title">{item.name}</h4>
                  <p className="cart-item-price">{(item.finalPrice || item.price).toLocaleString()} ₽</p>
                  {item.duration && (
                    <p className="cart-item-duration">⏱️ {item.duration} минут</p>
                  )}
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
                  <button 
                    className="remove-item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        
        {cart.length > 0 && (
          <>
            <div className="cart-summary">
              <div className="cart-total">
                Итого: <strong>{getTotalPrice().toLocaleString()} ₽</strong>
              </div>
              <div className="cart-items-count">
                Товаров и услуг: {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </div>
            </div>
            <div className="cart-actions">
              <button className="btn btn-secondary" onClick={clearCart}>
                Очистить корзину
              </button>
              <button className="btn btn-primary" onClick={() => {
                alert('Заказ оформлен! С вами свяжутся для уточнения деталей услуг.');
                clearCart();
                setIsCartOpen(false);
              }}>
                Оформить заказ
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;