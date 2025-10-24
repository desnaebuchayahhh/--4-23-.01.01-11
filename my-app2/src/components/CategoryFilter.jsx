import React, { useState } from 'react';
import { useService } from '../contexts/ServiceContext';
import { useAuth } from '../contexts/AuthContext';

const CategoryFilter = ({ selectedCategories, onCategoryToggle, onClearFilters }) => {
  const { categories, loading, error, addCategory } = useService();
  const { user } = useAuth();
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      await addCategory({
        name: newCategoryName.trim(),
        description: ''
      });
      setNewCategoryName('');
      setShowAddForm(false);
    } catch (error) {
      console.error('Ошибка при добавлении категории:', error);
    }
  };

  if (loading) {
    return (
      <aside className="category-filter">
        <div className="loading">Загрузка категорий...</div>
      </aside>
    );
  }

  if (error) {
    return (
      <aside className="category-filter">
        <div className="error-message">Ошибка: {error}</div>
      </aside>
    );
  }

  return (
    <aside className="category-filter">
      <div className="filter-header">
        <h3>Категории</h3>
        <div className="filter-actions">
          {selectedCategories.length > 0 && (
            <button 
              className="clear-filters-btn"
              onClick={onClearFilters}
            >
              Очистить
            </button>
          )}
          {user?.role === 'admin' && (
            <button 
              className="add-category-btn"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              +
            </button>
          )}
        </div>
      </div>

      {user?.role === 'admin' && showAddForm && (
        <form onSubmit={handleAddCategory} className="add-category-form">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Название категории"
            className="category-input"
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Добавить
            </button>
            <button 
              type="button" 
              onClick={() => setShowAddForm(false)}
              className="btn-secondary"
            >
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className="categories-list">
        {categories.map(category => (
          <label key={category.id} className="category-checkbox">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category.id)}
              onChange={() => onCategoryToggle(category.id)}
            />
            <span className="checkmark"></span>
            <span className="category-info">
              <span className="category-name">{category.name}</span>
              {category.description && (
                <span className="category-description">{category.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="no-categories">
          Категории не найдены
        </div>
      )}
    </aside>
  );
};

export default CategoryFilter;