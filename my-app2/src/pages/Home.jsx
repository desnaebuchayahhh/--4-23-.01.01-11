import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">OneNote</span>
              <br />
              Техника и услуги
            </h1>
            <p className="hero-subtitle">
              Все для ваших Apple-устройств в одном месте. 
              Покупайте новую технику, ремонтируйте старую или обменивайте по программе трейд-ин.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary btn-large">
                🛍️ Начать покупки
              </Link>
              {!user && (
                <Link to="/login" className="btn-secondary btn-large">
                  🔐 Войти в аккаунт
                </Link>
              )}
            </div>
          </div>
          <div className="hero-visual">
            <div className="device-showcase">
              <div className="device iphone">
                <div className="device-screen">
                  <span>iPhone</span>
                </div>
              </div>
              <div className="device macbook">
                <div className="device-screen">
                  <span>MacBook</span>
                </div>
              </div>
              <div className="device airpods">
                <div className="device-screen">
                  <span>AirPods</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {user && (
        <section className="welcome-section">
          <div className="container">
            <div className="welcome-card">
              <div className="welcome-content">
                <h3>С возвращением, {user.name}! 👋</h3>
                {user.personalDiscount > 0 && (
                  <div className="discount-highlight">
                    <span className="discount-badge">🎁 Ваша скидка {user.personalDiscount}%</span>
                    <p>Действует на все товары в магазине</p>
                  </div>
                )}
              </div>
              <div className="welcome-stats">
                <div className="stat">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Товаров</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Поддержка</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Гарантия</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Почему выбирают нас</h2>
            <p>Комплексный подход к обслуживанию вашей техники</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Новейшая техника</h3>
              <p>Самые современные модели iPhone, MacBook, iPad и аксессуаров с официальной гарантией</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3>Профессиональный ремонт</h3>
              <p>Ремонт любой сложности с использованием оригинальных запчастей и 6-месячной гарантией</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Выгодный трейд-ин</h3>
              <p>Обменяйте старую технику на новую с максимальной выгодой. Бесплатная оценка онлайн</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Быстрая доставка</h3>
              <p>Доставка по городу за 2 часа или в день заказа. Самовывоз из наших магазинов</p>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Категории</h2>
            <p>Выберите интересующий вас раздел</p>
          </div>
          <div className="categories-grid">
            <Link to="/products?type=products" className="category-card">
              <div className="category-icon">📱</div>
              <h3>Техника</h3>
              <p>Смартфоны, ноутбуки, планшеты и аксессуары</p>
              <span className="category-link">Смотреть →</span>
            </Link>
            <Link to="/products?type=repair" className="category-card">
              <div className="category-icon">🔧</div>
              <h3>Ремонт</h3>
              <p>Замена экранов, батарей, чистка и диагностика</p>
              <span className="category-link">Узнать больше →</span>
            </Link>
            <Link to="/products?type=tradein" className="category-card">
              <div className="category-icon">🔄</div>
              <h3>Трейд-ин</h3>
              <p>Обмен старой техники на скидку для новой</p>
              <span className="category-link">Оценить устройство →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="products-preview-section">
        <div className="container">
          <div className="section-header">
            <h2>Популярные товары</h2>
            <p>Самые востребованные позиции в нашем магазине</p>
          </div>
          <div className="products-preview-grid">
            <div className="product-preview-card">
              <div className="product-preview-image">
                <img src="https://playboom.ru/upload/iblock/6c2/01uhqh683qzwf2di90vtblpfnz4he12z/proorange1.png" alt="iPhone" />
              </div>
              <h4>iPhone 17 Pro Max</h4>
              <p className="price">от 159 999 ₽</p>
            </div>
            <div className="product-preview-card">
              <div className="product-preview-image">
                <img src="https://avatars.mds.yandex.net/i?id=44e6864e85003d7a7413f7c502da23f7_l-8484564-images-thumbs&n=13" alt="MacBook" />
              </div>
              <h4>MacBook Pro 16"</h4>
              <p className="price">от 311 000 ₽</p>
            </div>
            <div className="product-preview-card">
              <div className="product-preview-image">
                <img src="https://parkhouse.istudio-kazan.ru/upload/iblock/310/1w7uorr3xuf7n5k8sydu1mgh34bcck1a.png" alt="AirPods" />
              </div>
              <h4>AirPods 4</h4>
              <p className="price">от 20 000 ₽</p>
            </div>
          </div>
          <div className="section-actions">
            <Link to="/products" className="btn-primary">
              Смотреть весь каталог
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Готовы к обновлению?</h2>
            <p>Присоединяйтесь к тысячам довольных клиентов, которые выбрали TechStore для покупки и обслуживания своей техники</p>
            <div className="cta-actions">
              <Link to="/products" className="btn-primary btn-large">
                🛒 Начать покупки
              </Link>
              <Link to="/products?type=repair" className="btn-secondary btn-large">
                🔧 Заказать ремонт
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;