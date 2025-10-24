import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useService } from '../contexts/ServiceContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { updateProductDiscount } = useService();
  const [isAdding, setIsAdding] = useState(false);
  const [showDiscountForm, setShowDiscountForm] = useState(false);
  const [newDiscount, setNewDiscount] = useState(product.discount || 0);

  const calculateFinalPrice = () => {
    let price = product.price;
    
    if (product.discount > 0) {
      price = price * (1 - product.discount / 100);
    }
    
    if (user?.personalDiscount > 0) {
      price = price * (1 - user.personalDiscount / 100);
    }
    
    return Math.round(price);
  };

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    const productWithFinalPrice = {
      ...product,
      finalPrice: calculateFinalPrice(),
      originalPrice: product.price,
      userDiscount: user?.personalDiscount || 0,
      type: product.type // сохраняем тип для отображения в корзине
    };
    
    addToCart(productWithFinalPrice);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsAdding(false);
  };

  const handleUpdateDiscount = async (e) => {
    e.preventDefault();
    try {
      await updateProductDiscount(product.id, parseInt(newDiscount));
      setShowDiscountForm(false);
    } catch (error) {
      console.error('Ошибка при обновлении скидки:', error);
    }
  };

  const finalPrice = calculateFinalPrice();
  const hasProductDiscount = product.discount > 0;
  const hasUserDiscount = user?.personalDiscount > 0;

  const getButtonText = () => {
    if (product.type === 'repair') return 'Добавить ремонт';
    if (product.type === 'tradein') return 'Добавить трейд-ин';
    return 'В корзину';
  };

  const getButtonIcon = () => {
    if (product.type === 'repair') return '🔧';
    if (product.type === 'tradein') return '🔄';
    return '🛒';
  };

  const getTypeLabel = () => {
    if (product.type === 'repair') return 'Услуга ремонта';
    if (product.type === 'tradein') return 'Услуга трейд-ина';
    return 'Товар';
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        
        {hasProductDiscount && (
          <div className="discount-badge">
            -{product.discount}%
          </div>
        )}
        
        <div className="type-label">
          {getTypeLabel()}
        </div>
        
        {user?.role === 'admin' && (
          <button 
            className="admin-edit-btn"
            onClick={() => setShowDiscountForm(!showDiscountForm)}
            title="Изменить скидку"
          >
            ⚙️
          </button>
        )}

        <div className="product-overlay">
          <button 
            className={`add-to-cart-btn ${isAdding ? 'adding' : ''}`}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? (
              <span className="loading-spinner"></span>
            ) : (
              <>
                <span className="cart-icon">{getButtonIcon()}</span>
                {getButtonText()}
              </>
            )}
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        {product.duration && (
          <div className="product-meta">
            <span className="product-duration">⏱️ {product.duration} мин</span>
          </div>
        )}

        {product.specs && (
          <div className="product-specs">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="spec-item">
                <span className="spec-name">{key}:</span>
                <span className="spec-value">{value}</span>
              </div>
            ))}
          </div>
        )}

        {product.price > 0 ? (
          <div className="product-pricing">
            {hasProductDiscount && (
              <div className="original-price">
                {product.price.toLocaleString()} ₽
              </div>
            )}
            
            <div className="final-price">
              {finalPrice.toLocaleString()} ₽
            </div>

            {hasUserDiscount && (
              <div className="user-discount-badge">
                Ваша скидка: {user.personalDiscount}%
              </div>
            )}
          </div>
        ) : (
          <div className="free-service">
            Бесплатная услуга
          </div>
        )}

        {user?.role === 'admin' && showDiscountForm && (
          <form onSubmit={handleUpdateDiscount} className="discount-form">
            <label>
              Скидка на товар (%):
              <input
                type="number"
                min="0"
                max="100"
                value={newDiscount}
                onChange={(e) => setNewDiscount(e.target.value)}
                className="discount-input"
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn-small">
                Сохранить
              </button>
              <button 
                type="button" 
                onClick={() => setShowDiscountForm(false)}
                className="btn-small btn-secondary"
              >
                Отмена
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProductCard;