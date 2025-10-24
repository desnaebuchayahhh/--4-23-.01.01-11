// components/admin/DiscountManager.jsx
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const DiscountManager = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [userDiscounts, setUserDiscounts] = useState([]);
  const [globalDiscounts, setGlobalDiscounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingGlobal, setEditingGlobal] = useState(null);
  const [showGlobalForm, setShowGlobalForm] = useState(false);
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [userDiscountForm, setUserDiscountForm] = useState({
    discount: '',
    reason: '',
    expiresAt: ''
  });
  
  const [globalDiscountForm, setGlobalDiscountForm] = useState({
    name: '',
    discount: '',
    appliesTo: 'all',
    minOrderAmount: ''
  });

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'users') {
        const [usersData, discountsData] = await Promise.all([
          api.getUsers(),
          api.getUserDiscounts()
        ]);
        setUsers(usersData);
        setUserDiscounts(discountsData);
      } else if (activeTab === 'global') {
        const globalData = await api.getGlobalDiscounts();
        setGlobalDiscounts(globalData);
      }
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchByEmail = async () => {
    if (!searchEmail.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      const results = await api.searchUsersByEmail(searchEmail);
      setSearchResults(results);
    } catch (error) {
      console.error('Ошибка поиска:', error);
      alert('Ошибка при поиске пользователя: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUserDiscount = (user) => {
    setEditingUser(user);
    setUserDiscountForm({
      discount: user.personalDiscount || '',
      reason: '',
      expiresAt: ''
    });
  };

  const handleSaveUserDiscount = async () => {
    if (!editingUser || !userDiscountForm.discount) return;

    setLoading(true);
    try {
      await api.updateUserDiscount(editingUser.id, {
        discount: parseInt(userDiscountForm.discount),
        reason: userDiscountForm.reason,
        expiresAt: userDiscountForm.expiresAt || null,
        adminId: user.id
      });
      
      setEditingUser(null);
      setUserDiscountForm({ discount: '', reason: '', expiresAt: '' });
      await loadData();
    } catch (error) {
      console.error('Ошибка сохранения скидки:', error);
      alert('Ошибка при сохранении скидки: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveUserDiscount = async (userId) => {
    if (!confirm('Вы уверены, что хотите удалить скидку?')) return;

    setLoading(true);
    try {
      await api.removeUserDiscount(userId);
      await loadData();
    } catch (error) {
      console.error('Ошибка удаления скидки:', error);
      alert('Ошибка при удалении скидки: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditGlobalDiscount = (discount) => {
    setEditingGlobal(discount);
    setGlobalDiscountForm({
      name: discount.name,
      discount: discount.discount,
      appliesTo: discount.appliesTo,
      minOrderAmount: discount.minOrderAmount || ''
    });
    setShowGlobalForm(true);
  };

  const handleCreateGlobalDiscount = () => {
    setEditingGlobal(null);
    setGlobalDiscountForm({
      name: '',
      discount: '',
      appliesTo: 'all',
      minOrderAmount: ''
    });
    setShowGlobalForm(true);
  };

  const handleSaveGlobalDiscount = async () => {
    if (!globalDiscountForm.name || !globalDiscountForm.discount) return;

    setLoading(true);
    try {
      if (editingGlobal) {
        await api.updateGlobalDiscount(editingGlobal.id, {
          ...globalDiscountForm,
          discount: parseInt(globalDiscountForm.discount),
          minOrderAmount: globalDiscountForm.minOrderAmount ? parseInt(globalDiscountForm.minOrderAmount) : 0
        });
      } else {
        await api.createGlobalDiscount({
          ...globalDiscountForm,
          discount: parseInt(globalDiscountForm.discount),
          minOrderAmount: globalDiscountForm.minOrderAmount ? parseInt(globalDiscountForm.minOrderAmount) : 0
        });
      }
      
      setShowGlobalForm(false);
      setEditingGlobal(null);
      await loadData();
    } catch (error) {
      console.error('Ошибка сохранения глобальной скидки:', error);
      alert('Ошибка при сохранении скидки: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGlobalDiscount = async (discountId) => {
    if (!confirm('Вы уверены, что хотите удалить глобальную скидку?')) return;

    setLoading(true);
    try {
      await api.deleteGlobalDiscount(discountId);
      await loadData();
    } catch (error) {
      console.error('Ошибка удаления скидки:', error);
      alert('Ошибка при удалении скидки: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const displayUsers = searchEmail ? searchResults : users;

  if (loading) {
    return (
      <div className="discount-manager">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="discount-manager">
      <div className="admin-header">
        <h1>Управление скидками</h1>
      </div>

      <div className="discount-tabs">
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Персональные скидки
        </button>
        <button 
          className={`tab-btn ${activeTab === 'global' ? 'active' : ''}`}
          onClick={() => setActiveTab('global')}
        >
          🌍 Глобальные скидки
        </button>
      </div>

      <div className="discount-content">
        {activeTab === 'users' && (
          <div className="users-discounts">
            <div className="section-header">
              <h2>Персональные скидки пользователей</h2>
              
              <div className="search-section">
                <div className="search-box">
                  <input
                    type="email"
                    value={searchEmail}
                    onChange={(e) => setSearchEmail(e.target.value)}
                    placeholder="Поиск клиента по email..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchByEmail()}
                  />
                  <button 
                    className="btn-primary"
                    onClick={handleSearchByEmail}
                    disabled={loading}
                  >
                    {loading ? 'Поиск...' : 'Найти'}
                  </button>
                </div>
                {searchEmail && (
                  <div className="search-info">
                    Найдено: {searchResults.length} пользователей
                    <button 
                      className="btn-link"
                      onClick={() => {
                        setSearchEmail('');
                        setSearchResults([]);
                      }}
                    >
                      Показать всех
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="users-grid">
              {displayUsers.map(user => (
                <div key={user.id} className="user-card">
                  <div className="user-info">
                    <div className="user-avatar">{user.avatar}</div>
                    <div className="user-details">
                      <h4>{user.name}</h4>
                      <p>{user.email}</p>
                      <div className="user-stats">
                        <span className={`discount-badge ${user.personalDiscount > 0 ? 'active' : ''}`}>
                          Скидка: {user.personalDiscount}%
                        </span>
                        <span className="user-role">{user.role}</span>
                      </div>
                    </div>
                  </div>
                  <div className="user-actions">
                    <button 
                      className="btn-primary btn-small"
                      onClick={() => handleEditUserDiscount(user)}
                    >
                      {user.personalDiscount > 0 ? 'Изменить' : 'Добавить'}
                    </button>
                    {user.personalDiscount > 0 && (
                      <button 
                        className="btn-danger btn-small"
                        onClick={() => handleRemoveUserDiscount(user.id)}
                      >
                        Удалить
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {editingUser && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <div className="modal-header">
                    <h3>Настройка скидки для {editingUser.name}</h3>
                    <button onClick={() => setEditingUser(null)}>×</button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Размер скидки (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={userDiscountForm.discount}
                        onChange={(e) => setUserDiscountForm(prev => ({
                          ...prev,
                          discount: e.target.value
                        }))}
                        placeholder="Введите размер скидки"
                      />
                    </div>
                    <div className="form-group">
                      <label>Причина скидки</label>
                      <input
                        type="text"
                        value={userDiscountForm.reason}
                        onChange={(e) => setUserDiscountForm(prev => ({
                          ...prev,
                          reason: e.target.value
                        }))}
                        placeholder="Например: Постоянный клиент"
                      />
                    </div>
                    <div className="form-group">
                      <label>Дата окончания (необязательно)</label>
                      <input
                        type="date"
                        value={userDiscountForm.expiresAt}
                        onChange={(e) => setUserDiscountForm(prev => ({
                          ...prev,
                          expiresAt: e.target.value
                        }))}
                      />
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button 
                      className="btn-secondary"
                      onClick={() => setEditingUser(null)}
                    >
                      Отмена
                    </button>
                    <button 
                      className="btn-primary"
                      onClick={handleSaveUserDiscount}
                      disabled={!userDiscountForm.discount || loading}
                    >
                      {loading ? 'Сохранение...' : 'Сохранить'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'global' && (
          <div className="global-discounts">
            <div className="section-header">
              <h2>Глобальные скидки</h2>
              <button 
                className="btn-primary"
                onClick={handleCreateGlobalDiscount}
              >
                + Добавить скидку
              </button>
            </div>

            <div className="discounts-grid">
              {globalDiscounts.map(discount => (
                <div key={discount.id} className="discount-card">
                  <div className="discount-info">
                    <h4>{discount.name}</h4>
                    <div className="discount-value">{discount.discount}%</div>
                    <div className="discount-details">
                      <span>Применяется к: {
                        discount.appliesTo === 'all' ? 'Все пользователи' :
                        discount.appliesTo === 'new_users' ? 'Новые пользователи' :
                        'Постоянные клиенты'
                      }</span>
                      {discount.minOrderAmount > 0 && (
                        <span>Мин. заказ: {discount.minOrderAmount} ₽</span>
                      )}
                    </div>
                  </div>
                  <div className="discount-actions">
                    <button 
                      className="btn-secondary btn-small"
                      onClick={() => handleEditGlobalDiscount(discount)}
                    >
                      Изменить
                    </button>
                    <button 
                      className="btn-danger btn-small"
                      onClick={() => handleDeleteGlobalDiscount(discount.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {showGlobalForm && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <div className="modal-header">
                    <h3>{editingGlobal ? 'Редактирование' : 'Создание'} глобальной скидки</h3>
                    <button onClick={() => setShowGlobalForm(false)}>×</button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Название скидки</label>
                      <input
                        type="text"
                        value={globalDiscountForm.name}
                        onChange={(e) => setGlobalDiscountForm(prev => ({
                          ...prev,
                          name: e.target.value
                        }))}
                        placeholder="Например: Новогодняя скидка"
                      />
                    </div>
                    <div className="form-group">
                      <label>Размер скидки (%)</label>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={globalDiscountForm.discount}
                        onChange={(e) => setGlobalDiscountForm(prev => ({
                          ...prev,
                          discount: e.target.value
                        }))}
                        placeholder="Введите размер скидки"
                      />
                    </div>
                    <div className="form-group">
                      <label>Применяется к</label>
                      <select
                        value={globalDiscountForm.appliesTo}
                        onChange={(e) => setGlobalDiscountForm(prev => ({
                          ...prev,
                          appliesTo: e.target.value
                        }))}
                      >
                        <option value="all">Все пользователи</option>
                        <option value="new_users">Только новые пользователи</option>
                        <option value="returning">Только постоянные клиенты</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Минимальная сумма заказа (необязательно)</label>
                      <input
                        type="number"
                        value={globalDiscountForm.minOrderAmount}
                        onChange={(e) => setGlobalDiscountForm(prev => ({
                          ...prev,
                          minOrderAmount: e.target.value
                        }))}
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button 
                      className="btn-secondary"
                      onClick={() => setShowGlobalForm(false)}
                    >
                      Отмена
                    </button>
                    <button 
                      className="btn-primary"
                      onClick={handleSaveGlobalDiscount}
                      disabled={!globalDiscountForm.name || !globalDiscountForm.discount || loading}
                    >
                      {loading ? 'Сохранение...' : 'Сохранить'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscountManager;