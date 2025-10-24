import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { useService } from '../contexts/ServiceContext';

const Products = () => {
  const { filteredProducts, loading, error, filterProductsByCategories } = useService();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    filterProductsByCategories(selectedCategories);
  }, [selectedCategories, filterProductsByCategories]);

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setActiveTab('all');
  };

  const filteredByType = filteredProducts.filter(product => {
    if (activeTab === 'all') return true;
    if (activeTab === 'products') return product.type === 'product';
    if (activeTab === 'repair') return product.type === 'repair';
    if (activeTab === 'tradein') return product.type === 'tradein';
    return true;
  });

  const productsCount = filteredProducts.filter(p => p.type === 'product').length;
  const repairCount = filteredProducts.filter(p => p.type === 'repair').length;
  const tradeInCount = filteredProducts.filter(p => p.type === 'tradein').length;

  if (loading) {
    return (
      <div className="products-page">
        <div className="loading-container">
          <div className="loading-spinner-large"></div>
          <p>Загрузка товаров...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-page">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Ошибка при загрузке товаров</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Магазин техники и услуг</h1>
        <div className="products-stats">
          <span>Товары: {productsCount}</span>
          <span>Ремонт: {repairCount}</span>
          <span>Трейд-ин: {tradeInCount}</span>
        </div>
      </div>

      <div className="products-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          Все ({filteredProducts.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Техника ({productsCount})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'repair' ? 'active' : ''}`}
          onClick={() => setActiveTab('repair')}
        >
          Ремонт ({repairCount})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'tradein' ? 'active' : ''}`}
          onClick={() => setActiveTab('tradein')}
        >
          Трейд-ин ({tradeInCount})
        </button>
      </div>
      
      <div className="products-layout">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          onClearFilters={handleClearFilters}
        />
        
        <div className="products-content">
          {filteredByType.length > 0 ? (
            <div className="products-grid">
              {filteredByType.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <div className="no-products-icon">🔍</div>
              <h3>Товары не найдены</h3>
              <p>Попробуйте изменить параметры фильтрации</p>
              {selectedCategories.length > 0 && (
                <button 
                  onClick={handleClearFilters}
                  className="btn-primary"
                >
                  Очистить фильтры
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;