const API_BASE_URL = 'https://api.techstore.example';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Администратор Системы',
    role: 'admin',
    personalDiscount: 15,
    phone: '+7 (999) 123-45-67',
    avatar: '👨‍💼',
    createdAt: new Date('2024-01-15'),
    lastLogin: new Date('2024-12-19'),
    isActive: true
  },
  {
    id: 2,
    email: 'user@example.com',
    password: 'user123',
    name: 'Иван Петров',
    role: 'user',
    personalDiscount: 5,
    phone: '+7 (999) 987-65-43',
    avatar: '👤',
    createdAt: new Date('2024-02-20'),
    lastLogin: new Date('2024-12-18'),
    isActive: true
  },
  {
    id: 3,
    email: 'vip@example.com',
    password: 'vip123',
    name: 'Анна Сидорова',
    role: 'user',
    personalDiscount: 20,
    phone: '+7 (999) 555-44-33',
    avatar: '👩',
    createdAt: new Date('2024-03-10'),
    lastLogin: new Date('2024-12-17'),
    isActive: true
  }
];

const roles = [
  { 
    id: 1, 
    name: 'admin', 
    permissions: ['users:read', 'users:write', 'users:delete', 'products:read', 'products:write', 'products:delete', 'categories:read', 'categories:write', 'categories:delete']
  },
  { 
    id: 2, 
    name: 'user', 
    permissions: ['products:read', 'categories:read']
  }
];

let categories = [
  {
    id: 1,
    name: 'Смартфоны',
    description: 'Мобильные телефоны и аксессуары Apple',
    image: '📱',
    sortOrder: 1,
    isActive: true,
    productCount: 8
  },
  {
    id: 2,
    name: 'Ноутбуки',
    description: 'Портативные компьютеры MacBook',
    image: '💻',
    sortOrder: 2,
    isActive: true,
    productCount: 6
  },
  {
    id: 3,
    name: 'Наушники',
    description: 'Беспроводные и проводные наушники',
    image: '🎧',
    sortOrder: 3,
    isActive: true,
    productCount: 5
  },
  {
    id: 4,
    name: 'Часы',
    description: 'Умные часы и фитнес-трекеры Apple Watch',
    image: '⌚',
    sortOrder: 4,
    isActive: true,
    productCount: 4
  },
  {
    id: 5,
    name: 'Планшеты',
    description: 'Планшеты и графические планшеты iPad',
    image: '📟',
    sortOrder: 5,
    isActive: true,
    productCount: 3
  },
  {
    id: 6,
    name: 'Ремонт',
    description: 'Услуги по ремонту и обслуживанию техники',
    image: '🔧',
    sortOrder: 6,
    isActive: true,
    productCount: 7
  },
  {
    id: 7,
    name: 'Трейд-ин',
    description: 'Обмен старой техники на новую',
    image: '🔄',
    sortOrder: 7,
    isActive: true,
    productCount: 4
  }
];

let products = [
  {
    id: 1,
    name: "iPhone 17 Pro Max 1TB",
    description: "Флагманский смартфон с улучшенной камерой 48MP, процессором A19 Pro и всегда включенным дисплеем",
    price: 159999,
    originalPrice: 179999,
    categoryId: 1,
    discount: 11,
    image: "https://playboom.ru/upload/iblock/6c2/01uhqh683qzwf2di90vtblpfnz4he12z/proorange1.png",
    stock: 15,
    type: 'product',
    isActive: true,
    isFeatured: true,
    rating: 4.9
  },
  {
    id: 2,
    name: "iPhone 16 Pro 512GB",
    description: "Профессиональный смартфон с камерой 48MP и титановым дизайном",
    price: 129999,
    originalPrice: 139999,
    categoryId: 1,
    discount: 7,
    image: "https://img.mvideo.ru/Pdb/400403028b2.jpg",
    stock: 25,
    type: 'product',
    isActive: true,
    rating: 4.8
  },
  {
    id: 3,
    name: "MacBook Pro 16'' M3 Max",
    description: "Профессиональный ноутбук для творчества и работы с чипом M3 Max",
    price: 311000,
    originalPrice: 329000,
    categoryId: 2,
    discount: 5,
    image: "https://avatars.mds.yandex.net/i?id=44e6864e85003d7a7413f7c502da23f7_l-8484564-images-thumbs&n=13",
    stock: 8,
    type: 'product',
    isActive: true,
    isFeatured: true,
    rating: 4.9
  },
  {
    id: 4,
    name: "MacBook Air 15'' M2",
    description: "Ультратонкий ноутбук с дисплеем Liquid Retina 15.3 дюйма",
    price: 149990,
    originalPrice: 159990,
    categoryId: 2,
    discount: 6,
    image: "https://st.overclockers.ru/legacy/blog/422120/358217_O.jpg",
    stock: 12,
    type: 'product',
    isActive: true,
    rating: 4.7
  },
  {
    id: 5,
    name: "AirPods Pro 4",
    description: "Беспроводные наушники с улучшенным звуком, активным шумоподавлением и прозрачным режимом",
    price: 24990,
    originalPrice: 27990,
    categoryId: 3,
    discount: 11,
    image: "https://parkhouse.istudio-kazan.ru/upload/iblock/310/1w7uorr3xuf7n5k8sydu1mgh34bcck1a.png",
    stock: 30,
    type: 'product',
    isActive: true,
    isFeatured: true,
    rating: 4.8
  },
  {
    id: 6,
    name: "Apple Watch Series 11 45mm",
    description: "Умные часы с расширенными функциями здоровья, отслеживанием сна и фитнес-трекингом",
    price: 45990,
    originalPrice: 49990,
    categoryId: 4,
    discount: 8,
    image: "https://avatars.mds.yandex.net/get-vertis-journal/3934100/iphone_17_-_25.png_1757448680887/845x845",
    stock: 20,
    type: 'product',
    isActive: true,
    rating: 4.7
  },
  {
    id: 7,
    name: "iPad Pro 13'' M2 1TB",
    description: "Мощный планшет для профессиональной работы с поддержкой Apple Pencil и Magic Keyboard",
    price: 134990,
    originalPrice: 144990,
    categoryId: 5,
    discount: 7,
    image: "https://avatars.mds.yandex.net/get-mpic/14368984/2a000001965309aab78e7bd213f6fd31e173/orig",
    stock: 10,
    type: 'product',
    isActive: true,
    rating: 4.9
  },
  {
    id: 8,
    name: "Ремонт экрана смартфона",
    description: "Профессиональная замена дисплея на оригинальные запчасти. Включает диагностику и гарантию 90 дней",
    price: 7990,
    originalPrice: 8990,
    duration: 60,
    categoryId: 6,
    discount: 11,
    type: 'repair',
    isActive: true,
    isFeatured: true,
    rating: 4.8
  },
  {
    id: 9,
    name: "Замена батареи",
    description: "Установка новой оригинальной батареи с увеличенным сроком службы. Восстановление автономности устройства",
    price: 4990,
    originalPrice: 5490,
    duration: 45,
    categoryId: 6,
    discount: 9,
    type: 'repair',
    isActive: true,
    rating: 4.7
  },
  {
    id: 10,
    name: "Чистка от пыли и влаги",
    description: "Полная чистка устройства от пыли, грязи и следов влаги. Профилактика коррозии и поломок",
    price: 1990,
    duration: 30,
    categoryId: 6,
    type: 'repair',
    isActive: true,
    rating: 4.6
  },
  {
    id: 11,
    name: "Трейд-ин смартфона",
    description: "Оценка и обмен вашего старого смартфона на скидку при покупке нового iPhone. Бесплатная диагностика",
    price: 0,
    duration: 30,
    categoryId: 7,
    type: 'tradein',
    isActive: true,
    isFeatured: true,
    rating: 4.9
  },
  {
    id: 12,
    name: "Трейд-ин ноутбука",
    description: "Выгодный обмен старого ноутбука на скидку для нового MacBook. Онлайн оценка за 10 минут",
    price: 0,
    duration: 45,
    categoryId: 7,
    type: 'tradein',
    isActive: true,
    rating: 4.8
  }
];

let payments = [
  {
    id: 1,
    orderId: 1,
    amount: 169989,
    method: "card",
    status: "completed",
    transactionId: "txn_001",
    paidAt: new Date('2024-12-15T14:30:00'),
    createdAt: new Date('2024-12-15T14:30:00')
  },
  {
    id: 2,
    orderId: 2,
    amount: 24990,
    method: "card",
    status: "completed",
    transactionId: "txn_002",
    paidAt: new Date('2024-12-18T10:15:00'),
    createdAt: new Date('2024-12-18T10:15:00')
  }
];

let promotions = [
  {
    id: 1,
    name: "Новогодняя распродажа",
    description: "Скидки до 20% на всю технику Apple",
    discountType: "percentage",
    discountValue: 20,
    startDate: new Date('2024-12-15'),
    endDate: new Date('2024-12-31'),
    isActive: true
  }
];

const generateId = (array) => Math.max(0, ...array.map(item => item.id)) + 1;

export const api = {
  async getCategories(filters = {}) {
    await delay(400);
    let filteredCategories = categories.filter(category => category.isActive !== false);
    if (filters.featured) {
      filteredCategories = filteredCategories.filter(category => category.isFeatured);
    }
    return filteredCategories;
  },

  async getCategoryById(id) {
    await delay(300);
    const category = categories.find(c => c.id === id && c.isActive !== false);
    if (!category) throw new Error('Категория не найдена');
    return category;
  },

  async createCategory(categoryData) {
    await delay(500);
    const newCategory = {
      id: generateId(categories),
      ...categoryData,
      sortOrder: categoryData.sortOrder || categories.length + 1,
      isActive: true,
      productCount: 0,
      createdAt: new Date()
    };
    categories.push(newCategory);
    return newCategory;
  },

  async updateCategory(id, updateData) {
    await delay(500);
    const categoryIndex = categories.findIndex(c => c.id === id);
    if (categoryIndex === -1) throw new Error('Категория не найдена');
    categories[categoryIndex] = { ...categories[categoryIndex], ...updateData };
    return categories[categoryIndex];
  },

  async deleteCategory(id) {
    await delay(400);
    const categoryIndex = categories.findIndex(c => c.id === id);
    if (categoryIndex === -1) throw new Error('Категория не найдена');
    categories[categoryIndex].isActive = false;
    return { success: true };
  },

  async getProducts(filters = {}) {
    await delay(600);
    let filteredProducts = products.filter(product => product.isActive !== false);
    if (filters.categoryId) {
      filteredProducts = filteredProducts.filter(product => product.categoryId === filters.categoryId);
    }
    if (filters.categoryIds && filters.categoryIds.length > 0) {
      filteredProducts = filteredProducts.filter(product => filters.categoryIds.includes(product.categoryId));
    }
    if (filters.type) {
      filteredProducts = filteredProducts.filter(product => product.type === filters.type);
    }
    if (filters.featured) {
      filteredProducts = filteredProducts.filter(product => product.isFeatured);
    }
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm)
      );
    }
    if (filters.sortBy) {
      filteredProducts.sort((a, b) => {
        switch (filters.sortBy) {
          case 'price_asc': return a.price - b.price;
          case 'price_desc': return b.price - a.price;
          case 'name': return a.name.localeCompare(b.name);
          case 'rating': return (b.rating || 0) - (a.rating || 0);
          case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
          default: return 0;
        }
      });
    }
    if (filters.page && filters.limit) {
      const start = (filters.page - 1) * filters.limit;
      const end = start + filters.limit;
      filteredProducts = filteredProducts.slice(start, end);
    }
    return filteredProducts;
  },

  async getProductById(id) {
    await delay(400);
    const product = products.find(p => p.id === id && p.isActive !== false);
    if (!product) throw new Error('Товар не найден');
    return product;
  },

  async createProduct(productData) {
    await delay(700);
    const newProduct = {
      id: generateId(products),
      ...productData,
      stock: productData.stock || 0,
      rating: 0,
      reviewCount: 0,
      isActive: true,
      createdAt: new Date()
    };
    products.push(newProduct);
    const categoryIndex = categories.findIndex(c => c.id === newProduct.categoryId);
    if (categoryIndex !== -1) {
      categories[categoryIndex].productCount++;
    }
    return newProduct;
  },

  async updateProduct(id, updateData) {
    await delay(600);
    const productIndex = products.findIndex(p => p.id === id);
    if (productIndex === -1) throw new Error('Товар не найден');
    products[productIndex] = { ...products[productIndex], ...updateData };
    return products[productIndex];
  },

  async updateProductDiscount(productId, discount) {
    await delay(500);
    const product = products.find(p => p.id === productId);
    if (!product) throw new Error('Товар не найден');
    product.discount = discount;
    return product;
  },

  async deleteProduct(id) {
    await delay(400);
    const productIndex = products.findIndex(p => p.id === id);
    if (productIndex === -1) throw new Error('Товар не найден');
    products[productIndex].isActive = false;
    return { success: true };
  },

  async getPromotions(filters = {}) {
    await delay(400);
    let filteredPromotions = promotions.filter(promo => promo.isActive && new Date(promo.endDate) > new Date());
    if (filters.active) {
      const now = new Date();
      filteredPromotions = filteredPromotions.filter(promo => new Date(promo.startDate) <= now && new Date(promo.endDate) >= now);
    }
    return filteredPromotions;
  },

  async search(query, filters = {}) {
    await delay(500);
    let results = { products: [], categories: [], services: [] };
    const searchTerm = query.toLowerCase();
    results.products = products.filter(product => product.isActive && (
      product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm)
    ));
    results.categories = categories.filter(category => category.isActive && (
      category.name.toLowerCase().includes(searchTerm) || category.description.toLowerCase().includes(searchTerm)
    ));
    results.services = results.products.filter(product => product.type === 'repair' || product.type === 'tradein');
    results.products = results.products.filter(product => product.type === 'product');
    return results;
  },

  // ==================== ПЛАТЕЖИ ====================
  async getPayments(filters = {}) {
    await delay(500);
    let filteredPayments = payments;
    
    if (filters.orderId) {
      filteredPayments = filteredPayments.filter(payment => 
        payment.orderId === filters.orderId
      );
    }
    
    if (filters.status) {
      filteredPayments = filteredPayments.filter(payment => 
        payment.status === filters.status
      );
    }
    
    return filteredPayments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getPaymentById(id) {
    await delay(400);
    const payment = payments.find(p => p.id === id);
    if (!payment) {
      throw new Error('Платеж не найден');
    }
    return payment;
  },

  async createPayment(paymentData) {
    await delay(600);
    const newPayment = {
      id: generateId(payments),
      ...paymentData,
      status: 'pending',
      createdAt: new Date()
    };
    
    payments.push(newPayment);
    return newPayment;
  },

  async updatePaymentStatus(id, status) {
    await delay(500);
    const paymentIndex = payments.findIndex(p => p.id === id);
    if (paymentIndex === -1) {
      throw new Error('Платеж не найден');
    }
    
    payments[paymentIndex].status = status;
    payments[paymentIndex].updatedAt = new Date();
    
    if (status === 'completed') {
      payments[paymentIndex].paidAt = new Date();
    }
    
    return payments[paymentIndex];
  }
};